export const __rspack_esm_ids = [164460]
export const __webpack_modules__ = {
  IvHC(e, t, a) {
    var o = a("alUj"),
      i = a("H5Qk"),
      l = a("bVeK")
    let s = (0, i.YK)({
        create_dashboard: {
          id: "localConversation.codexTool.create_dashboard.state",
          defaultMessage:
            "{state, select, active{Creating dashboard} completed{Created dashboard} following{created dashboard} failed{Couldn't create dashboard} failedFollowing{couldn't create dashboard} other{Create dashboard}}",
        },
        read_dashboard: {
          id: "localConversation.codexTool.read_dashboard.state",
          defaultMessage:
            "{state, select, active{Reading dashboard} completed{Read dashboard} following{read dashboard} failed{Couldn't read dashboard} failedFollowing{couldn't read dashboard} other{Read dashboard}}",
        },
        edit_dashboard: {
          id: "localConversation.codexTool.edit_dashboard.state",
          defaultMessage:
            "{state, select, active{Editing dashboard} completed{Edited dashboard} following{edited dashboard} failed{Couldn\u2019t edit dashboard} failedFollowing{couldn\u2019t edit dashboard} other{Edit dashboard}}",
        },
      }),
      c = {
        "dashboards.create_dashboard": { message: s.create_dashboard, icon: (0, o.jsx)(l.$n1, {}) },
        "dashboards.read_dashboard": { message: s.read_dashboard, icon: (0, o.jsx)(l.$n1, {}) },
        "dashboards.edit_dashboard": { message: s.edit_dashboard, icon: (0, o.jsx)(l.$n1, {}) },
      }
    a.d(
      t,
      {},
      {
        B: function (e, t, a) {
          if (("codex_apps" !== e && "dashboards" !== e) || (null != a && "connector_openai_dashboards" !== a))
            return null
          let o = t.replace(/^dashboards[._]/, ""),
            i = null != a || ("codex_apps" === e && o !== t),
            l = `dashboards.${o}`
          return i && Object.hasOwn(c, l) ? l : null
        },
        J: c,
      },
    )
  },
  J0Jr(e, t, a) {
    var o = a("alUj"),
      i = a("niyd"),
      l = a("RqCy"),
      s = a("PGrW"),
      c = a("iuzp"),
      n = a("IWSp"),
      r = a("pasN")
    a.d(
      t,
      {},
      {
        _: function (e) {
          let t,
            a = (0, i.c)(3),
            d = "work" === (0, s.L7)((0, l.yv)(r.lP)) ? n.A : c.A
          return (
            a[0] !== d || a[1] !== e ? ((t = (0, o.jsx)(d, { ...e })), (a[0] = d), (a[1] = e), (a[2] = t)) : (t = a[2]),
            t
          )
        },
      },
    )
  },
  DYB3(e, t, a) {
    a.d(t, { ji: () => L, g1: () => R, $9: () => G, gK: () => S })
    var o = a("ASxG"),
      i = a("IvHC"),
      l = a("xSzB"),
      s = a("MlPN"),
      c = a("alUj"),
      n = a("Kfdv"),
      r = a("AWFT"),
      d = a("suxU"),
      p = a("SDZ9"),
      m = a("H5Qk"),
      _ = a("HOLv"),
      v = a("bVeK")
    let u = (0, m.YK)({
        list_spaces: {
          id: "localConversation.codexTool.list_spaces.state",
          defaultMessage:
            "{state, select, active{Listing spaces} completed{Listed spaces} following{listed spaces} failed{Couldn\u2019t list spaces} failedFollowing{couldn\u2019t list spaces} other{List spaces}}",
        },
        create_space: {
          id: "localConversation.codexTool.create_space.state",
          defaultMessage:
            "{state, select, active{Creating space} completed{Created space} following{created space} failed{Couldn\u2019t create space} failedFollowing{couldn\u2019t create space} other{Create space}}",
        },
        list_pages: {
          id: "localConversation.codexTool.list_pages.state",
          defaultMessage:
            "{state, select, active{Listing pages} completed{Listed pages} following{listed pages} failed{Couldn\u2019t list pages} failedFollowing{couldn\u2019t list pages} other{List pages}}",
        },
        find_pages: {
          id: "localConversation.codexTool.find_pages.state",
          defaultMessage:
            "{state, select, active{Searching pages} completed{Searched pages} following{searched pages} failed{Couldn\u2019t search pages} failedFollowing{couldn\u2019t search pages} other{Search pages}}",
        },
        create_page: {
          id: "localConversation.codexTool.create_page.state",
          defaultMessage:
            "{state, select, active{Creating page} completed{Created page} following{created page} failed{Couldn\u2019t create page} failedFollowing{couldn\u2019t create page} other{Create page}}",
        },
        move_page: {
          id: "localConversation.codexTool.move_page.state",
          defaultMessage:
            "{state, select, active{Moving page} completed{Moved page} following{moved page} failed{Couldn\u2019t move page} failedFollowing{couldn\u2019t move page} other{Move page}}",
        },
        read_page: {
          id: "localConversation.codexTool.read_page.state",
          defaultMessage:
            "{state, select, active{Reading page} completed{Read page} following{read page} failed{Couldn\u2019t read page} failedFollowing{couldn\u2019t read page} other{Read page}}",
        },
        read_page_changes: {
          id: "localConversation.codexTool.read_page_changes.state",
          defaultMessage:
            "{state, select, active{Checking page changes} completed{Checked page changes} following{checked page changes} failed{Couldn\u2019t check page changes} failedFollowing{couldn\u2019t check page changes} other{Check page changes}}",
        },
        edit_page: {
          id: "localConversation.codexTool.edit_page.state",
          defaultMessage:
            "{state, select, active{Editing page} completed{Edited page} following{edited page} failed{Couldn\u2019t edit page} failedFollowing{couldn\u2019t edit page} other{Edit page}}",
        },
        create_page_visualization: {
          id: "localConversation.codexTool.create_page_visualization.state",
          defaultMessage:
            "{state, select, active{Adding visualization} completed{Added visualization} following{added visualization} failed{Couldn\u2019t add visualization} failedFollowing{couldn\u2019t add visualization} other{Add visualization}}",
        },
        list_page_comments: {
          id: "localConversation.codexTool.list_page_comments.state",
          defaultMessage:
            "{state, select, active{Listing comments} completed{Listed comments} following{listed comments} failed{Couldn\u2019t list comments} failedFollowing{couldn\u2019t list comments} other{List comments}}",
        },
        manage_page_comment: {
          id: "localConversation.codexTool.manage_page_comment.state",
          defaultMessage:
            "{state, select, active{Adding comment} completed{Added comment} following{added comment} failed{Couldn\u2019t add comment} failedFollowing{couldn\u2019t add comment} other{Add comment}}",
        },
        search_sharing_recipients: {
          id: "localConversation.codexTool.search_sharing_recipients.state",
          defaultMessage:
            "{state, select, active{Searching people and groups} completed{Searched people and groups} following{searched people and groups} failed{Couldn\u2019t search people and groups} failedFollowing{couldn\u2019t search people and groups} other{Search people and groups}}",
        },
        get_page_sharing: {
          id: "localConversation.codexTool.get_page_sharing.state",
          defaultMessage:
            "{state, select, active{Checking page access} completed{Checked page access} following{checked page access} failed{Couldn\u2019t check page access} failedFollowing{couldn\u2019t check page access} other{Check page access}}",
        },
        get_space_sharing: {
          id: "localConversation.codexTool.get_space_sharing.state",
          defaultMessage:
            "{state, select, active{Checking space access} completed{Checked space access} following{checked space access} failed{Couldn\u2019t check space access} failedFollowing{couldn\u2019t check space access} other{Check space access}}",
        },
        update_page_sharing: {
          id: "localConversation.codexTool.update_page_sharing.state",
          defaultMessage:
            "{state, select, active{Updating page access} completed{Requested page access change} following{requested page access change} failed{Couldn\u2019t update page access} failedFollowing{couldn\u2019t update page access} other{Update page access}}",
        },
        update_space_sharing: {
          id: "localConversation.codexTool.update_space_sharing.state",
          defaultMessage:
            "{state, select, active{Updating space access} completed{Updated space access} following{updated space access} failed{Couldn\u2019t update space access} failedFollowing{couldn\u2019t update space access} other{Update space access}}",
        },
        replace_visualization: {
          id: "localConversation.codexTool.replace_visualization.state",
          defaultMessage:
            "{state, select, active{Replacing visualization} completed{Replaced visualization} following{replaced visualization} failed{Couldn\u2019t replace visualization} failedFollowing{couldn\u2019t replace visualization} other{Replace visualization}}",
        },
        comment_reply: {
          id: "localConversation.codexTool.comment_reply.state",
          defaultMessage:
            "{state, select, active{Replying to comment} completed{Replied to comment} following{replied to comment} failed{Couldn\u2019t reply to comment} failedFollowing{couldn\u2019t reply to comment} other{Reply to comment}}",
        },
        comment_resolve: {
          id: "localConversation.codexTool.comment_resolve.state",
          defaultMessage:
            "{state, select, active{Resolving comment} completed{Resolved comment} following{resolved comment} failed{Couldn\u2019t resolve comment} failedFollowing{couldn\u2019t resolve comment} other{Resolve comment}}",
        },
        comment_reopen: {
          id: "localConversation.codexTool.comment_reopen.state",
          defaultMessage:
            "{state, select, active{Reopening comment} completed{Reopened comment} following{reopened comment} failed{Couldn\u2019t reopen comment} failedFollowing{couldn\u2019t reopen comment} other{Reopen comment}}",
        },
        comment_edit: {
          id: "localConversation.codexTool.comment_edit.state",
          defaultMessage:
            "{state, select, active{Editing comment} completed{Edited comment} following{edited comment} failed{Couldn\u2019t edit comment} failedFollowing{couldn\u2019t edit comment} other{Edit comment}}",
        },
        comment_delete_message: {
          id: "localConversation.codexTool.comment_delete_message.state",
          defaultMessage:
            "{state, select, active{Deleting comment} completed{Deleted comment} following{deleted comment} failed{Couldn\u2019t delete comment} failedFollowing{couldn\u2019t delete comment} other{Delete comment}}",
        },
        comment_react: {
          id: "localConversation.codexTool.comment_react.state",
          defaultMessage:
            "{state, select, active{Adding reaction} completed{Added reaction} following{added reaction} failed{Couldn\u2019t add reaction} failedFollowing{couldn\u2019t add reaction} other{Add reaction}}",
        },
        comment_remove_reaction: {
          id: "localConversation.codexTool.comment_remove_reaction.state",
          defaultMessage:
            "{state, select, active{Removing reaction} completed{Removed reaction} following{removed reaction} failed{Couldn\u2019t remove reaction} failedFollowing{couldn\u2019t remove reaction} other{Remove reaction}}",
        },
        comment_delete_thread: {
          id: "localConversation.codexTool.comment_delete_thread.state",
          defaultMessage:
            "{state, select, active{Deleting discussion} completed{Deleted discussion} following{deleted discussion} failed{Couldn\u2019t delete discussion} failedFollowing{couldn\u2019t delete discussion} other{Delete discussion}}",
        },
        open_page: {
          id: "localConversation.codexTool.open_page.state",
          defaultMessage:
            "{state, select, active{Opening page} completed{Opened page} following{opened page} failed{Couldn\u2019t open page} failedFollowing{couldn\u2019t open page} other{Open page}}",
        },
      }),
      g = {
        open_page: { message: u.open_page, icon: (0, c.jsx)(v.oQS, {}) },
        list_spaces: { message: u.list_spaces, icon: (0, c.jsx)(v.HPc, {}) },
        create_space: { message: u.create_space, icon: (0, c.jsx)(v.HPc, {}) },
        list_pages: { message: u.list_pages, icon: (0, c.jsx)(_.I, { asset: p.U }) },
        find_pages: { message: u.find_pages, icon: (0, c.jsx)(v.QmT, {}) },
        create_page: { message: u.create_page, icon: (0, c.jsx)(v.mgx, {}) },
        move_page: { message: u.move_page, icon: (0, c.jsx)(v.efV, {}) },
        read_page: { message: u.read_page, icon: (0, c.jsx)(v.oQS, {}) },
        read_page_changes: { message: u.read_page_changes, icon: (0, c.jsx)(_.I, { asset: r.Y }) },
        edit_page: { message: u.edit_page, icon: (0, c.jsx)(v.Npl, {}) },
        create_page_visualization: {
          message: u.create_page_visualization,
          icon: (0, c.jsx)(_.I, { asset: d.q, className: "shrink-0" }),
        },
        list_page_comments: { message: u.list_page_comments, icon: (0, c.jsx)(v.OHc, {}) },
        manage_page_comment: { message: u.manage_page_comment, icon: (0, c.jsx)(v.OHc, {}) },
        search_sharing_recipients: { message: u.search_sharing_recipients, icon: (0, c.jsx)(v.QmT, {}) },
        get_page_sharing: { message: u.get_page_sharing, icon: (0, c.jsx)(v.oJq, {}) },
        get_space_sharing: { message: u.get_space_sharing, icon: (0, c.jsx)(v.oJq, {}) },
        update_page_sharing: { message: u.update_page_sharing, icon: (0, c.jsx)(v.oJq, {}) },
        update_space_sharing: { message: u.update_space_sharing, icon: (0, c.jsx)(v.oJq, {}) },
        replace_visualization: {
          message: u.replace_visualization,
          icon: (0, c.jsx)(_.I, { asset: d.q, className: "shrink-0" }),
        },
        comment_reply: { message: u.comment_reply, icon: (0, c.jsx)(v.OHc, {}) },
        comment_resolve: { message: u.comment_resolve, icon: (0, c.jsx)(_.I, { asset: n.N }) },
        comment_reopen: { message: u.comment_reopen, icon: (0, c.jsx)(v.OHc, {}) },
        comment_edit: { message: u.comment_edit, icon: (0, c.jsx)(v.Npl, {}) },
        comment_delete_message: { message: u.comment_delete_message, icon: (0, c.jsx)(v.cSG, {}) },
        comment_react: { message: u.comment_react, icon: (0, c.jsx)(v.OSQ, {}) },
        comment_remove_reaction: { message: u.comment_remove_reaction, icon: (0, c.jsx)(v.OSQ, {}) },
        comment_delete_thread: { message: u.comment_delete_thread, icon: (0, c.jsx)(v.cSG, {}) },
      }
    var h = a("vbL5"),
      f = a("v2mk"),
      C = a("Hkqr"),
      y = a("acxW"),
      M = a("V9Nm"),
      A = a("gIZH"),
      T = a("kCYE"),
      b = a("pZuV"),
      w = a("J0Jr")
    let x = (0, m.YK)({
        cloudCreatePartial: {
          id: "localConversation.codexTool.cloudCreatePartial",
          defaultMessage:
            "{state, select, following{created {started} of {total} cloud chats} other{Created {started} of {total} cloud chats}}",
        },
        create_thread: {
          id: "localConversation.codexTool.create_thread.state",
          defaultMessage:
            "{state, select, active{Creating chat} completed{Created chat} following{created chat} failed{Couldn\u2019t create chat} failedFollowing{couldn\u2019t create chat} other{Create chat}}",
        },
        create_worktree: {
          id: "localConversation.codexTool.create_worktree.creationState",
          defaultMessage:
            "{state, select, active{Creating worktree} pending{Creating worktree} pendingFollowing{creating worktree} completed{Created worktree} following{created worktree} failed{Couldn\u2019t complete worktree setup} failedFollowing{couldn\u2019t complete worktree setup} other{Create worktree}}",
        },
        get_worktree_creation_status: {
          id: "localConversation.codexTool.get_worktree_creation_status.state",
          defaultMessage:
            "{state, select, active{Checking worktree status} completed{Checked worktree status} following{checked worktree status} failed{Couldn\u2019t check worktree status} failedFollowing{couldn\u2019t check worktree status} other{Check worktree status}}",
        },
        fork_thread: {
          id: "localConversation.codexTool.fork_thread.state",
          defaultMessage:
            "{state, select, active{Branching chat} completed{Branched chat} following{branched chat} failed{Couldn\u2019t branch chat} failedFollowing{couldn\u2019t branch chat} other{Branch chat}}",
        },
        list_threads: {
          id: "localConversation.codexTool.list_threads.state",
          defaultMessage:
            "{state, select, active{Listing chats} completed{Listed chats} following{listed chats} failed{Couldn\u2019t list chats} failedFollowing{couldn\u2019t list chats} other{List chats}}",
        },
        list_archived_threads: {
          id: "localConversation.codexTool.list_archived_threads.state",
          defaultMessage:
            "{state, select, active{Listing archived chats} completed{Listed archived chats} following{listed archived chats} failed{Couldn\u2019t list archived chats} failedFollowing{couldn\u2019t list archived chats} other{List archived chats}}",
        },
        read_thread: {
          id: "localConversation.codexTool.read_thread.state",
          defaultMessage:
            "{state, select, active{Reading chat} completed{Read chat} following{read chat} failed{Couldn\u2019t read chat} failedFollowing{couldn\u2019t read chat} other{Read chat}}",
        },
        send_message_to_thread: {
          id: "localConversation.codexTool.send_message_to_thread.state",
          defaultMessage:
            "{state, select, active{Sending message to chat} completed{Sent message to chat} following{sent message to chat} failed{Couldn\u2019t send message to chat} failedFollowing{couldn\u2019t send message to chat} other{Send message to chat}}",
        },
        set_thread_speed: {
          id: "localConversation.codexTool.set_thread_speed.state",
          defaultMessage:
            "{state, select, active{Changing chat speed} completed{Changed chat speed} following{changed chat speed} failed{Couldn\u2019t change chat speed} failedFollowing{couldn\u2019t change chat speed} other{Change chat speed}}",
        },
        wait_threads: {
          id: "localConversation.codexTool.wait_threads.state",
          defaultMessage:
            "{state, select, active{Waiting for chats} completed{Waited for chats} following{waited for chats} failed{Couldn\u2019t wait for chats} failedFollowing{couldn\u2019t wait for chats} other{Wait for chats}}",
        },
        handoff_thread: {
          id: "localConversation.codexTool.handoff_thread.state",
          defaultMessage:
            "{state, select, active{Requesting chat handoff} completed{Requested chat handoff} following{requested chat handoff} failed{Couldn\u2019t request chat handoff} failedFollowing{couldn\u2019t request chat handoff} other{Request chat handoff}}",
        },
        get_handoff_status: {
          id: "localConversation.codexTool.get_handoff_status.state",
          defaultMessage:
            "{state, select, active{Checking handoff status} completed{Checked handoff status} following{checked handoff status} failed{Couldn\u2019t check handoff status} failedFollowing{couldn\u2019t check handoff status} other{Check handoff status}}",
        },
        set_thread_archived: {
          id: "localConversation.codexTool.set_thread_archived.state",
          defaultMessage:
            "{state, select, active{Archiving chat} completed{Archived chat} following{archived chat} failed{Couldn\u2019t archive chat} failedFollowing{couldn\u2019t archive chat} other{Archive chat}}",
        },
        set_thread_title: {
          id: "localConversation.codexTool.set_thread_title.state",
          defaultMessage:
            "{state, select, active{Renaming chat} completed{Renamed chat} following{renamed chat} failed{Couldn\u2019t rename chat} failedFollowing{couldn\u2019t rename chat} other{Rename chat}}",
        },
        list_projects: {
          id: "localConversation.codexTool.list_projects.state",
          defaultMessage:
            "{state, select, active{Listing projects} completed{Listed projects} following{listed projects} failed{Couldn\u2019t list projects} failedFollowing{couldn\u2019t list projects} other{List projects}}",
        },
        create_sidebar_section: {
          id: "localConversation.codexTool.create_sidebar_section.state",
          defaultMessage:
            "{state, select, active{Creating section} completed{Created section} following{created section} failed{Couldn\u2019t create section} failedFollowing{couldn\u2019t create section} other{Create section}}",
        },
        rename_sidebar_section: {
          id: "localConversation.codexTool.rename_sidebar_section.state",
          defaultMessage:
            "{state, select, active{Renaming section} completed{Renamed section} following{renamed section} failed{Couldn\u2019t rename section} failedFollowing{couldn\u2019t rename section} other{Rename section}}",
        },
        delete_sidebar_section: {
          id: "localConversation.codexTool.delete_sidebar_section.state",
          defaultMessage:
            "{state, select, active{Deleting section} completed{Deleted section} following{deleted section} failed{Couldn\u2019t delete section} failedFollowing{couldn\u2019t delete section} other{Delete section}}",
        },
        move_thread_to_project: {
          id: "localConversation.codexTool.move_thread_to_project.state",
          defaultMessage:
            "{state, select, active{Moving chat} completed{Moved chat} following{moved chat} failed{Couldn\u2019t move chat} failedFollowing{couldn\u2019t move chat} other{Move chat}}",
        },
        move_thread_to_sidebar_section: {
          id: "localConversation.codexTool.move_thread_to_sidebar_section.state",
          defaultMessage:
            "{state, select, active{Moving chat to section} completed{Moved chat to section} following{moved chat to section} failed{Couldn\u2019t move chat to section} failedFollowing{couldn\u2019t move chat to section} other{Move chat to section}}",
        },
        move_project_to_sidebar_section: {
          id: "localConversation.codexTool.move_project_to_sidebar_section.state",
          defaultMessage:
            "{state, select, active{Moving project to section} completed{Moved project to section} following{moved project to section} failed{Couldn\u2019t move project to section} failedFollowing{couldn\u2019t move project to section} other{Move project to section}}",
        },
        reorder_section: {
          id: "localConversation.codexTool.reorder_section.state",
          defaultMessage:
            "{state, select, active{Reordering section} completed{Reordered section} following{reordered section} failed{Couldn\u2019t reorder section} failedFollowing{couldn\u2019t reorder section} other{Reorder section}}",
        },
        reorder_sidebar_projects: {
          id: "localConversation.codexTool.reorder_sidebar_projects.state",
          defaultMessage:
            "{state, select, active{Reordering projects} completed{Reordered projects} following{reordered projects} failed{Couldn\u2019t reorder projects} failedFollowing{couldn\u2019t reorder projects} other{Reorder projects}}",
        },
        reorder_sidebar_sections: {
          id: "localConversation.codexTool.reorder_sidebar_sections.state",
          defaultMessage:
            "{state, select, active{Reordering sections} completed{Reordered sections} following{reordered sections} failed{Couldn\u2019t reorder sections} failedFollowing{couldn\u2019t reorder sections} other{Reorder sections}}",
        },
        share_thread: {
          id: "localConversation.codexTool.share_thread.state",
          defaultMessage:
            "{state, select, active{Creating share link} completed{Created share link} following{created share link} failed{Couldn\u2019t create share link} failedFollowing{couldn\u2019t create share link} other{Create share link}}",
        },
        automation_update: {
          id: "localConversation.codexTool.automation_update.state",
          defaultMessage:
            "{state, select, active{Creating scheduled task} completed{Created scheduled task} following{created scheduled task} failed{Couldn\u2019t create scheduled task} failedFollowing{couldn\u2019t create scheduled task} other{Create scheduled task}}",
        },
        automation_mode_update: {
          id: "localConversation.codexTool.automation_mode_update.state",
          defaultMessage:
            "{state, select, active{Updating scheduled task} completed{Updated scheduled task} following{updated scheduled task} failed{Couldn\u2019t update scheduled task} failedFollowing{couldn\u2019t update scheduled task} other{Update scheduled task}}",
        },
        navigate_to_codex_page: {
          id: "localConversation.codexTool.navigate_to_codex_page.state",
          defaultMessage:
            "{state, select, active{Opening chat} completed{Opened chat} following{opened chat} failed{Couldn\u2019t open chat} failedFollowing{couldn\u2019t open chat} other{Open chat}}",
        },
        open_in_codex: {
          id: "localConversation.codexTool.open_in_codex.state",
          defaultMessage:
            "{state, select, active{Opening file} completed{Opened file} following{opened file} failed{Couldn\u2019t open file} failedFollowing{couldn\u2019t open file} other{Open file}}",
        },
        read_thread_terminal: {
          id: "localConversation.codexTool.read_thread_terminal.state",
          defaultMessage:
            "{state, select, active{Reading terminal} completed{Read terminal} following{read terminal} failed{Couldn\u2019t read terminal} failedFollowing{couldn\u2019t read terminal} other{Read terminal}}",
        },
        create_attachment: {
          id: "localConversation.codexTool.attach_artifact.state",
          defaultMessage:
            "{state, select, active{Attaching artifact} completed{Attached artifact} following{attached artifact} failed{Couldn\u2019t attach artifact} failedFollowing{couldn\u2019t attach artifact} other{Attach artifact}}",
        },
        list_attachments: {
          id: "localConversation.codexTool.list_artifacts.state",
          defaultMessage:
            "{state, select, active{Listing attached artifacts} completed{Listed attached artifacts} following{listed attached artifacts} failed{Couldn\u2019t list attached artifacts} failedFollowing{couldn\u2019t list attached artifacts} other{List attached artifacts}}",
        },
        remove_attachment: {
          id: "localConversation.codexTool.remove_artifact.state",
          defaultMessage:
            "{state, select, active{Detaching artifact} completed{Detached artifact} following{detached artifact} failed{Couldn\u2019t detach artifact} failedFollowing{couldn\u2019t detach artifact} other{Detach artifact}}",
        },
        read_settings: {
          id: "localConversation.codexTool.read_settings.state",
          defaultMessage:
            "{state, select, active{Reading settings} completed{Read settings} following{read settings} failed{Couldn\u2019t read settings} failedFollowing{couldn\u2019t read settings} other{Read settings}}",
        },
        write_settings: {
          id: "localConversation.codexTool.write_settings.state",
          defaultMessage:
            "{state, select, active{Updating settings} completed{Updated settings} following{updated settings} failed{Couldn\u2019t update settings} failedFollowing{couldn\u2019t update settings} other{Update settings}}",
        },
        uninstall_plugin: {
          id: "localConversation.codexTool.uninstall_plugin.state",
          defaultMessage:
            "{state, select, active{Uninstalling plugin} completed{Uninstalled plugin} following{uninstalled plugin} failed{Couldn\u2019t uninstall plugin} failedFollowing{couldn\u2019t uninstall plugin} other{Uninstall plugin}}",
        },
        get_usage_limits: {
          id: "localConversation.codexTool.get_usage_limits.state",
          defaultMessage:
            "{state, select, active{Checking usage} completed{Checked usage} following{checked usage} failed{Couldn\u2019t check usage} failedFollowing{couldn\u2019t check usage} other{Check usage}}",
        },
        consume_usage_reset: {
          id: "localConversation.codexTool.consume_usage_reset.state",
          defaultMessage:
            "{state, select, active{Requesting usage reset} completed{Requested usage reset} following{requested usage reset} failed{Couldn\u2019t request usage reset} failedFollowing{couldn\u2019t request usage reset} other{Request usage reset}}",
        },
        capture_screen_context: {
          id: "localConversation.codexTool.capture_screen_context.state",
          defaultMessage:
            "{state, select, active{Reading screen context} completed{Read screen context} following{read screen context} failed{Couldn\u2019t read screen context} failedFollowing{couldn\u2019t read screen context} other{Read screen context}}",
        },
        end_realtime_voice_call: {
          id: "localConversation.codexTool.end_realtime_voice_call.state",
          defaultMessage:
            "{state, select, active{Ending voice chat} completed{Ended voice chat} following{ended voice chat} failed{Couldn\u2019t end voice chat} failedFollowing{couldn\u2019t end voice chat} other{End voice chat}}",
        },
        fire_confetti: {
          id: "localConversation.codexTool.fire_confetti.state",
          defaultMessage:
            "{state, select, active{Requesting confetti} completed{Requested confetti} following{requested confetti} failed{Couldn\u2019t request confetti} failedFollowing{couldn\u2019t request confetti} other{Request confetti}}",
        },
        load_workspace_dependencies: {
          id: "localConversation.codexTool.load_workspace_dependencies.state",
          defaultMessage:
            "{state, select, active{Loading tools} completed{Loaded tools} following{loaded tools} failed{Couldn\u2019t load tools} failedFollowing{couldn\u2019t load tools} other{Load tools}}",
        },
        create_project: {
          id: "localConversation.codexTool.create_project.state",
          defaultMessage:
            "{state, select, active{Creating project} completed{Created project} following{created project} failed{Couldn\u2019t create project} failedFollowing{couldn\u2019t create project} other{Create project}}",
        },
        list_hosts: {
          id: "localConversation.codexTool.list_hosts.state",
          defaultMessage:
            "{state, select, active{Listing computers} completed{Listed computers} following{listed computers} failed{Couldn\u2019t list computers} failedFollowing{couldn\u2019t list computers} other{List computers}}",
        },
        set_thread_pinned: {
          id: "localConversation.codexTool.set_thread_pinned.state",
          defaultMessage:
            "{state, select, active{Pinning chat} completed{Pinned chat} following{pinned chat} failed{Couldn\u2019t pin chat} failedFollowing{couldn\u2019t pin chat} other{Pin chat}}",
        },
        transfer_voice_call: {
          id: "localConversation.codexTool.transfer_voice_call.state",
          defaultMessage:
            "{state, select, active{Transferring voice chat} completed{Transferred voice chat} following{transferred voice chat} failed{Couldn\u2019t transfer voice chat} failedFollowing{couldn\u2019t transfer voice chat} other{Transfer voice chat}}",
        },
        get_screen_annotations: {
          id: "localConversation.codexTool.get_screen_annotations.state",
          defaultMessage:
            "{state, select, active{Reading annotations} completed{Read annotations} following{read annotations} failed{Couldn\u2019t read annotations} failedFollowing{couldn\u2019t read annotations} other{Read annotations}}",
        },
        draw_screen_stroke: {
          id: "localConversation.codexTool.draw_screen_stroke.state",
          defaultMessage:
            "{state, select, active{Drawing annotations} completed{Drew annotations} following{drew annotations} failed{Couldn\u2019t draw annotations} failedFollowing{couldn\u2019t draw annotations} other{Draw annotations}}",
        },
        erase_screen_strokes: {
          id: "localConversation.codexTool.erase_screen_strokes.state",
          defaultMessage:
            "{state, select, active{Erasing annotations} completed{Erased annotations} following{erased annotations} failed{Couldn\u2019t erase annotations} failedFollowing{couldn\u2019t erase annotations} other{Erase annotations}}",
        },
        request_option_picker: {
          id: "localConversation.codexTool.request_option_picker.state",
          defaultMessage:
            "{state, select, active{Requesting option selection} completed{Requested option selection} following{requested option selection} failed{Couldn\u2019t request option selection} failedFollowing{couldn\u2019t request option selection} other{Request option selection}}",
        },
        request_onboarding_input: {
          id: "localConversation.codexTool.request_onboarding_input.state",
          defaultMessage:
            "{state, select, active{Requesting setup information} completed{Requested setup information} following{requested setup information} failed{Couldn\u2019t request setup information} failedFollowing{couldn\u2019t request setup information} other{Request setup information}}",
        },
        setup_codex_step: {
          id: "localConversation.codexTool.setup_codex_step.state",
          defaultMessage:
            "{state, select, active{Opening setup step} completed{Opened setup step} following{opened setup step} failed{Couldn\u2019t open setup step} failedFollowing{couldn\u2019t open setup step} other{Open setup step}}",
        },
        complete_conversational_onboarding_task: {
          id: "localConversation.codexTool.complete_conversational_onboarding_task.state",
          defaultMessage:
            "{state, select, active{Recording setup result} completed{Recorded setup result} following{recorded setup result} failed{Couldn\u2019t record setup result} failedFollowing{couldn\u2019t record setup result} other{Record setup result}}",
        },
        complete_sidebar_onboarding_checklist_task: {
          id: "localConversation.codexTool.complete_sidebar_onboarding_checklist_task.state",
          defaultMessage:
            "{state, select, active{Updating setup checklist} completed{Updated setup checklist} following{updated setup checklist} failed{Couldn\u2019t update setup checklist} failedFollowing{couldn\u2019t update setup checklist} other{Update setup checklist}}",
        },
        "cloud_threads.list": {
          id: "localConversation.codexTool.cloud_threads.list.state",
          defaultMessage:
            "{state, select, active{Listing cloud chats} completed{Listed cloud chats} following{listed cloud chats} failed{Couldn\u2019t list cloud chats} failedFollowing{couldn\u2019t list cloud chats} other{List cloud chats}}",
        },
        "cloud_threads.read": {
          id: "localConversation.codexTool.cloud_threads.read.state",
          defaultMessage:
            "{state, select, active{Reading cloud chat turn} completed{Read cloud chat turn} following{read cloud chat turn} failed{Couldn\u2019t read cloud chat turn} failedFollowing{couldn\u2019t read cloud chat turn} other{Read cloud chat turn}}",
        },
        "cloud_threads.create": {
          id: "localConversation.codexTool.cloud_threads.create.state",
          defaultMessage:
            "{state, select, active{Creating cloud chats} completed{Created cloud chats} following{created cloud chats} failed{Couldn\u2019t create cloud chats} failedFollowing{couldn\u2019t create cloud chats} other{Create cloud chats}}",
        },
        "cloud_threads.attach": {
          id: "localConversation.codexTool.cloud_threads.attach.state",
          defaultMessage:
            "{state, select, active{Attaching cloud chats} completed{Attached cloud chats} following{attached cloud chats} failed{Couldn\u2019t attach cloud chats} failedFollowing{couldn\u2019t attach cloud chats} other{Attach cloud chats}}",
        },
        "cloud_threads.send_message": {
          id: "localConversation.codexTool.cloud_threads.send_message.state",
          defaultMessage:
            "{state, select, active{Sending message to cloud chat} completed{Sent message to cloud chat} following{sent message to cloud chat} failed{Couldn\u2019t send message to cloud chat} failedFollowing{couldn\u2019t send message to cloud chat} other{Send message to cloud chat}}",
        },
        restore_chat: {
          id: "localConversation.codexTool.restore_chat.state",
          defaultMessage:
            "{state, select, active{Restoring chat} completed{Restored chat} following{restored chat} failed{Couldn\u2019t restore chat} failedFollowing{couldn\u2019t restore chat} other{Restore chat}}",
        },
        pin_chat: {
          id: "localConversation.codexTool.pin_chat.state",
          defaultMessage:
            "{state, select, active{Pinning chat} completed{Pinned chat} following{pinned chat} failed{Couldn\u2019t pin chat} failedFollowing{couldn\u2019t pin chat} other{Pin chat}}",
        },
        unpin_chat: {
          id: "localConversation.codexTool.unpin_chat.state",
          defaultMessage:
            "{state, select, active{Unpinning chat} completed{Unpinned chat} following{unpinned chat} failed{Couldn\u2019t unpin chat} failedFollowing{couldn\u2019t unpin chat} other{Unpin chat}}",
        },
        pin_project: {
          id: "localConversation.codexTool.pin_project.state",
          defaultMessage:
            "{state, select, active{Pinning project} completed{Pinned project} following{pinned project} failed{Couldn\u2019t pin project} failedFollowing{couldn\u2019t pin project} other{Pin project}}",
        },
        unpin_project: {
          id: "localConversation.codexTool.unpin_project.state",
          defaultMessage:
            "{state, select, active{Unpinning project} completed{Unpinned project} following{unpinned project} failed{Couldn\u2019t unpin project} failedFollowing{couldn\u2019t unpin project} other{Unpin project}}",
        },
        automation_view: {
          id: "localConversation.codexTool.automation_view.state",
          defaultMessage:
            "{state, select, active{Reading scheduled task} completed{Read scheduled task} following{read scheduled task} failed{Couldn\u2019t read scheduled task} failedFollowing{couldn\u2019t read scheduled task} other{Read scheduled task}}",
        },
        automation_delete: {
          id: "localConversation.codexTool.automation_delete.state",
          defaultMessage:
            "{state, select, active{Deleting scheduled task} completed{Deleted scheduled task} following{deleted scheduled task} failed{Couldn\u2019t delete scheduled task} failedFollowing{couldn\u2019t delete scheduled task} other{Delete scheduled task}}",
        },
        automation_suggested_create: {
          id: "localConversation.codexTool.automation_suggested_create.state",
          defaultMessage:
            "{state, select, active{Proposing scheduled task} completed{Proposed scheduled task} following{proposed scheduled task} failed{Couldn\u2019t propose scheduled task} failedFollowing{couldn\u2019t propose scheduled task} other{Propose scheduled task}}",
        },
        open_browser: {
          id: "localConversation.codexTool.open_browser.state",
          defaultMessage:
            "{state, select, active{Opening browser} completed{Opened browser} following{opened browser} failed{Couldn\u2019t open browser} failedFollowing{couldn\u2019t open browser} other{Open browser}}",
        },
        open_terminal: {
          id: "localConversation.codexTool.open_terminal.state",
          defaultMessage:
            "{state, select, active{Opening terminal} completed{Opened terminal} following{opened terminal} failed{Couldn\u2019t open terminal} failedFollowing{couldn\u2019t open terminal} other{Open terminal}}",
        },
        open_review: {
          id: "localConversation.codexTool.open_review.state",
          defaultMessage:
            "{state, select, active{Opening review} completed{Opened review} following{opened review} failed{Couldn\u2019t open review} failedFollowing{couldn\u2019t open review} other{Open review}}",
        },
      }),
      W = {
        ...i.J,
        "cloud_threads.create.partial": { message: x.cloudCreatePartial, icon: (0, c.jsx)(v.JSV, {}) },
        create_thread: { message: x.create_thread, icon: (0, c.jsx)(v.JSV, {}) },
        create_worktree: { message: x.create_worktree, icon: (0, c.jsx)(v.bxT, {}) },
        get_worktree_creation_status: { message: x.get_worktree_creation_status, icon: (0, c.jsx)(v.bxT, {}) },
        fork_thread: { message: x.fork_thread, icon: (0, c.jsx)(v.uH1, {}) },
        list_threads: { message: x.list_threads, icon: (0, c.jsx)(v.OHc, {}) },
        list_archived_threads: { message: x.list_archived_threads, icon: (0, c.jsx)(v.kaj, {}) },
        read_thread: { message: x.read_thread, icon: (0, c.jsx)(v.OHc, {}) },
        send_message_to_thread: { message: x.send_message_to_thread, icon: (0, c.jsx)(v.OHc, {}) },
        set_thread_speed: { message: x.set_thread_speed, icon: (0, c.jsx)(v.OHc, {}) },
        wait_threads: { message: x.wait_threads, icon: (0, c.jsx)(v.QC9, {}) },
        handoff_thread: { message: x.handoff_thread, icon: (0, c.jsx)(v.gkn, {}) },
        get_handoff_status: { message: x.get_handoff_status, icon: (0, c.jsx)(v.gkn, {}) },
        set_thread_archived: { message: x.set_thread_archived, icon: (0, c.jsx)(v.kaj, {}) },
        set_thread_title: { message: x.set_thread_title, icon: (0, c.jsx)(v.Npl, {}) },
        list_projects: { message: x.list_projects, icon: (0, c.jsx)(v.efV, {}) },
        create_sidebar_section: { message: x.create_sidebar_section, icon: (0, c.jsx)(v.efV, {}) },
        rename_sidebar_section: { message: x.rename_sidebar_section, icon: (0, c.jsx)(v.Npl, {}) },
        delete_sidebar_section: { message: x.delete_sidebar_section, icon: (0, c.jsx)(v.cSG, {}) },
        move_thread_to_project: { message: x.move_thread_to_project, icon: (0, c.jsx)(v.efV, {}) },
        move_thread_to_sidebar_section: { message: x.move_thread_to_sidebar_section, icon: (0, c.jsx)(v.efV, {}) },
        move_project_to_sidebar_section: { message: x.move_project_to_sidebar_section, icon: (0, c.jsx)(v.efV, {}) },
        reorder_section: { message: x.reorder_section, icon: (0, c.jsx)(v.cvX, {}) },
        reorder_sidebar_projects: { message: x.reorder_sidebar_projects, icon: (0, c.jsx)(v.cvX, {}) },
        reorder_sidebar_sections: { message: x.reorder_sidebar_sections, icon: (0, c.jsx)(v.cvX, {}) },
        share_thread: { message: x.share_thread, icon: (0, c.jsx)(_.I, { "aria-hidden": !1, asset: A.l }) },
        automation_update: { message: x.automation_update, icon: (0, c.jsx)(v.QC9, {}) },
        navigate_to_codex_page: { message: x.navigate_to_codex_page, icon: (0, c.jsx)(v.OHc, {}) },
        open_in_codex: { message: x.open_in_codex, icon: (0, c.jsx)(v.Z1A, {}) },
        read_thread_terminal: { message: x.read_thread_terminal, icon: (0, c.jsx)(v._dX, {}) },
        list_attachments: { message: x.list_attachments, icon: (0, c.jsx)(v.Z1A, {}) },
        remove_attachment: { message: x.remove_attachment, icon: (0, c.jsx)(v.ibM, {}) },
        attach_pull_request: { message: x.create_attachment, icon: (0, c.jsx)(v.ibM, {}) },
        attach_worktree: { message: x.create_attachment, icon: (0, c.jsx)(v.ibM, {}) },
        create_attachment: { message: x.create_attachment, icon: (0, c.jsx)(v.ibM, {}) },
        read_settings: { message: x.read_settings, icon: (0, c.jsx)(_.I, { asset: T.T }) },
        write_settings: { message: x.write_settings, icon: (0, c.jsx)(_.I, { asset: T.T }) },
        uninstall_plugin: { message: x.uninstall_plugin, icon: (0, c.jsx)(v.Dli, {}) },
        get_usage_limits: { message: x.get_usage_limits, icon: (0, c.jsx)(v.$n1, {}) },
        consume_usage_reset: { message: x.consume_usage_reset, icon: (0, c.jsx)(v.MUp, {}) },
        capture_screen_context: { message: x.capture_screen_context, icon: (0, c.jsx)(v.Som, {}) },
        end_realtime_voice_call: { message: x.end_realtime_voice_call, icon: (0, c.jsx)(_.I, { asset: b.L }) },
        fire_confetti: { message: x.fire_confetti, icon: (0, c.jsx)(w._, { className: "icon-xs" }) },
        load_workspace_dependencies: {
          message: x.load_workspace_dependencies,
          icon: (0, c.jsx)(w._, { className: "icon-xs" }),
        },
        create_project: { message: x.create_project, icon: (0, c.jsx)(v.efV, {}) },
        list_hosts: { message: x.list_hosts, icon: (0, c.jsx)(v.Som, {}) },
        set_thread_pinned: { message: x.set_thread_pinned, icon: (0, c.jsx)(v.P0k, {}) },
        transfer_voice_call: { message: x.transfer_voice_call, icon: (0, c.jsx)(v.ERJ, {}) },
        get_screen_annotations: { message: x.get_screen_annotations, icon: (0, c.jsx)(v.WtV, {}) },
        draw_screen_stroke: { message: x.draw_screen_stroke, icon: (0, c.jsx)(v.WtV, {}) },
        erase_screen_strokes: { message: x.erase_screen_strokes, icon: (0, c.jsx)(v.Xwi, {}) },
        request_option_picker: { message: x.request_option_picker, icon: (0, c.jsx)(w._, { className: "icon-xs" }) },
        request_onboarding_input: {
          message: x.request_onboarding_input,
          icon: (0, c.jsx)(w._, { className: "icon-xs" }),
        },
        setup_codex_step: { message: x.setup_codex_step, icon: (0, c.jsx)(w._, { className: "icon-xs" }) },
        complete_conversational_onboarding_task: {
          message: x.complete_conversational_onboarding_task,
          icon: (0, c.jsx)(w._, { className: "icon-xs" }),
        },
        complete_sidebar_onboarding_checklist_task: {
          message: x.complete_sidebar_onboarding_checklist_task,
          icon: (0, c.jsx)(w._, { className: "icon-xs" }),
        },
        "cloud_threads.list": { message: x["cloud_threads.list"], icon: (0, c.jsx)(v.OHc, {}) },
        "cloud_threads.read": { message: x["cloud_threads.read"], icon: (0, c.jsx)(v.OHc, {}) },
        "cloud_threads.create": { message: x["cloud_threads.create"], icon: (0, c.jsx)(v.JSV, {}) },
        "cloud_threads.attach": { message: x["cloud_threads.attach"], icon: (0, c.jsx)(v.ibM, {}) },
        "cloud_threads.send_message": { message: x["cloud_threads.send_message"], icon: (0, c.jsx)(v.OHc, {}) },
        restore_chat: { message: x.restore_chat, icon: (0, c.jsx)(v.kaj, {}) },
        pin_chat: { message: x.pin_chat, icon: (0, c.jsx)(v.P0k, {}) },
        unpin_chat: { message: x.unpin_chat, icon: (0, c.jsx)(v.ASU, {}) },
        pin_project: { message: x.pin_project, icon: (0, c.jsx)(v.P0k, {}) },
        unpin_project: { message: x.unpin_project, icon: (0, c.jsx)(v.ASU, {}) },
        automation_mode_update: { message: x.automation_mode_update, icon: (0, c.jsx)(v.QC9, {}) },
        automation_view: { message: x.automation_view, icon: (0, c.jsx)(v.QC9, {}) },
        automation_delete: { message: x.automation_delete, icon: (0, c.jsx)(v.QC9, {}) },
        automation_suggested_create: { message: x.automation_suggested_create, icon: (0, c.jsx)(v.QC9, {}) },
        open_browser: { message: x.open_browser, icon: (0, c.jsx)(v.ZEl, {}) },
        open_terminal: { message: x.open_terminal, icon: (0, c.jsx)(v._dX, {}) },
        open_review: { message: x.open_review, icon: (0, c.jsx)(v.ono, {}) },
      },
      k = o.Ikc({
        action: o.YjP().optional(),
        active: o.zMY().optional(),
        archived: o.zMY().optional(),
        pinned: o.zMY().optional(),
        sectionId: o.YjP().nullable().optional(),
        mode: o.YjP().optional(),
        replace_block: o.Ikc({}).optional(),
        target: o.Ikc({ type: o.YjP() }).optional(),
      }),
      j = o.Ikc({ type: o.euz("pending") }),
      P = new Map([
        ["list_threads", "cloud_threads.list"],
        ["read_thread", "cloud_threads.read"],
        ["create_thread", "cloud_threads.create"],
        ["attach_thread", "cloud_threads.attach"],
        ["send_message", "cloud_threads.send_message"],
      ]),
      q = new Set(P.values())
    function R({
      tool: e,
      arguments: t,
      completed: a,
      failed: o = !1,
      isLeading: i = !0,
      result: s,
      outputText: c,
      serverName: n,
    }) {
      let r,
        d,
        p,
        m = o,
        _ = e,
        v = !1
      switch (e) {
        case "create_worktree":
          if (null != c)
            try {
              v = j.safeParse(JSON.parse(c)).success
            } catch {}
          break
        case "cloud_threads.create":
          if (a && !o && s?.type === "success") {
            let e = (0, l.O9)({ isCodexAppsServer: !0, toolResult: s.raw }).structuredContent,
              t = M.A.safeParse(e)
            t.success &&
              t.data.results.some((e) => "failed" === e.status) &&
              ((d = t.data.results.filter((e) => "started" === e.status).length),
              (p = t.data.results.length),
              0 === d ? (m = !0) : (_ = "cloud_threads.create.partial"))
          }
          break
        case "set_thread_archived":
          N(t)?.archived === !1 && (_ = "restore_chat")
          break
        case "set_thread_pinned":
          N(t)?.pinned === !1 && (_ = "unpin_chat")
          break
        case "move_thread_to_sidebar_section":
        case "move_project_to_sidebar_section": {
          let a = N(t),
            o = "move_project_to_sidebar_section" === e ? "project" : "chat"
          ;(a?.sectionId === "pinned" && (_ = `pin_${o}`),
            null != a &&
              ((null == a.sectionId && Object.hasOwn(a, "sectionId")) ||
                "threads" === a.sectionId ||
                "chats" === a.sectionId) &&
              (_ = `unpin_${o}`))
          break
        }
        case "automation_update": {
          let e = N(t)?.mode
          null != e && "create" !== e && (_ = "update" === e ? "automation_mode_update" : `automation_${e}`)
          break
        }
        case "open_in_codex": {
          let e = N(t)?.target?.type
          null == e || (0, f.E)(e, "file", "library-file") || (_ = `open_${e}`)
        }
      }
      let u = Object.hasOwn(W, _) ? W[_] : void 0
      if (
        (null == u &&
          (0, f.E)(n, "codex_apps", "pages") &&
          ("manage_page_comment" === e
            ? ((r = N(t)),
              (_ =
                r?.action == null || "add" === r.action
                  ? "manage_page_comment"
                  : "react" === r.action && !1 === r.active
                    ? "comment_remove_reaction"
                    : `comment_${r.action}`))
            : "create_page_visualization" === e && N(t)?.replace_block != null && (_ = "replace_visualization"),
          Object.hasOwn(g, _) && (u = g[_])),
        null == u)
      )
        return null
      let h = "active"
      return (
        a &&
          ((h = i ? "completed" : "following"),
          m ? (h = i ? "failed" : "failedFollowing") : v && (h = i ? "pending" : "pendingFollowing")),
        { ...u, key: `${_}:${h}${null == p ? "" : `:${d}:${p}`}`, values: { state: h, started: d, total: p } }
      )
    }
    function N(e) {
      return k.safeParse(e).data
    }
    function G(e, t = !0) {
      return "codex_app" !== e.namespace && null != e.namespace
        ? null
        : R({
            tool: e.tool,
            arguments: e.arguments,
            completed: e.completed,
            failed: !1 === e.success,
            isLeading: t,
            outputText: e.contentItems?.find((e) => "inputText" === e.type)?.text,
          })
    }
    function L({ serverName: e, toolName: t, appContext: a, toolDisplay: o, matchingApp: l, pluginId: c }) {
      if ("codex_app" === e) return t
      let n = a?.actionName ?? t,
        r = a?.connectorId ?? l?.id,
        d = (0, i.B)(e, n, a?.connectorId ?? o?.connectorId)
      if (null != d) return d
      let p = (0, h.o)(e, n, r)
      return null != p
        ? p
        : "thread_management" === e && (0, s.FF)(e, c)
          ? (P.get(t) ?? null)
          : "codex_apps" !== e
            ? null
            : (function (e, t, a) {
                if (a === s.hB || (null == a && /^thread_management[._]/.test(e)))
                  return P.get(t.replace(/^thread_management[._]/, "")) ?? null
                if (null != a && "connector_openai_threads" !== a) return null
                let o = t.replace(/^cloud_threads[._]/, "")
                if (null == a && o === t) return null
                let i = `cloud_threads.${o}`
                return q.has(i) ? i : null
              })(t, n, r)
    }
    function S(e, t, a = !0) {
      let o = L({
        serverName: e.invocation.server,
        toolName: e.invocation.tool,
        pluginId: e.pluginId,
        appContext: e.appContext,
        toolDisplay: e.toolDisplay,
        matchingApp: (0, C.Mf)({
          appContext: e.appContext,
          apps: t,
          functionName: e.functionName,
          serverName: e.invocation.server,
          toolName: e.invocation.tool,
        }),
      })
      return null == o
        ? null
        : R({
            tool: o,
            arguments: e.invocation.arguments,
            completed: e.completed,
            failed: (0, y.Cb)({ result: e.result, isCodexAppsServer: "codex_apps" === e.invocation.server }),
            isLeading: a,
            result: e.result,
            outputText: e.result?.type === "success" ? e.result.content.find((e) => "text" === e.type)?.text : void 0,
            serverName: e.invocation.server,
          })
    }
  },
  aAb3(e, t, a) {
    var o = a("H5Qk"),
      i = a("ASxG")
    let l = (0, a("R2IA").Ys)({
        appRegistryKey: "browser",
        getMessages: () => s,
        toolArgumentsSchema: i.Ikc({}).strip(),
        tools: {},
      }),
      s = (0, o.YK)({
        controlConsentAllow: { id: "browser.controlConsent.allow", defaultMessage: "Allow" },
        namedControlConsentTitle: {
          id: "browser.controlConsent.namedBrowserTitle",
          defaultMessage: "Allow ChatGPT to use your {browserName}?",
        },
        controlConsentTitle: {
          id: "browser.controlConsent.genericBrowserTitle",
          defaultMessage: "Allow ChatGPT to use your browser?",
        },
        controlConsentDescription: {
          id: "browser.controlConsent.description",
          defaultMessage: "ChatGPT can read your open tabs and take actions in them to help complete your tasks.",
        },
        run_code_unsafe_active: {
          id: "localConversation.mcpToolActivity.browser.run_code_unsafe.active",
          defaultMessage: "Running JavaScript",
        },
        run_code_unsafe_completed: {
          id: "localConversation.mcpToolActivity.browser.run_code_unsafe.completed",
          defaultMessage: "Ran JavaScript",
        },
      })
    a.d(
      t,
      {},
      {
        Dd: function (e) {
          if (
            ("browser-use" !== e.connector_id && "connector_openai_browser" !== e.connector_id) ||
            "allow_browser_control" !== e.tool_name ||
            "browser-use-first-time-control" !== e.browser_use_elicitation_id
          )
            return null
          let t = i.YjP().trim().min(1).safeParse(e.browser_use_browser_name)
          return t.success
            ? {
                descriptor: s.namedControlConsentTitle,
                description: s.controlConsentDescription,
                approveLabel: s.controlConsentAllow,
                values: { browserName: t.data },
              }
            : {
                descriptor: s.controlConsentTitle,
                description: s.controlConsentDescription,
                approveLabel: s.controlConsentAllow,
              }
        },
        FY: l,
        KW: function (e, t) {
          return e ? t.formatMessage(s.run_code_unsafe_completed) : t.formatMessage(s.run_code_unsafe_active)
        },
      },
    )
  },
  R2IA(e, t, a) {
    var o = a("dVEH"),
      i = a.n(o),
      l = a("csnw")
    function s({ getMessages: e, getValues: t, approval: a }) {
      let o = (a, o) => {
        let i = t(a),
          l = e()
        return null == i ? a.intl.formatMessage(l.withoutContext[o]) : a.intl.formatMessage(l.withContext[o], i)
      }
      return { active: (e) => o(e, "active"), completed: (e) => o(e, "completed"), approval: a }
    }
    function c({ getMessages: e, getValue: t, maxPreviewLength: a, valueName: o, approval: i }) {
      return s({
        getMessages: e,
        getValues: ({ toolArguments: e }) => {
          if (null == e) return null
          let i = n({ maxLength: a, value: t(e) })
          return null == i ? null : { [o]: i }
        },
        approval: i,
      })
    }
    function n({ maxLength: e, value: t }) {
      if (null == t) return null
      let a = t.replace(/\s+/g, " ").trim()
      return 0 === a.length ? null : a.length <= e ? a : `${a.slice(0, e - 1).trimEnd()}\u{2026}`
    }
    a.d(
      t,
      {},
      {
        Ep: function ({
          getMessages: e,
          getQuery: t,
          maxPreviewLength: a,
          preferredKeys: o,
          shouldIncludeResultCount: i,
        }) {
          return {
            active: c({ getMessages: e, getValue: t, maxPreviewLength: a, valueName: "query" }).active,
            completed: (s) => {
              let c = e()
              if (null == s.toolArguments) return s.intl.formatMessage(c.withoutContext.completed)
              let r = n({ maxLength: a, value: t(s.toolArguments) })
              if (null != r) return s.intl.formatMessage(c.withContext.completed, { query: r })
              if (i(s.toolArguments)) {
                let e = (0, l.o)({ preferredKeys: o, toolResult: s.toolResult })
                if (null != e) return s.intl.formatMessage(c.completedCount, { count: e })
              }
              return s.intl.formatMessage(c.withoutContext.completed)
            },
          }
        },
        Jw: function (e, t) {
          return {
            active: ({ intl: t }) => t.formatMessage(e().active),
            completed: ({ intl: t }) => t.formatMessage(e().completed),
            approval: t,
          }
        },
        PM: function ({ getItemName: e, getMessages: t, maxPreviewLength: a, approval: o }) {
          return c({ getMessages: t, getValue: e, maxPreviewLength: a, valueName: "itemName", approval: o })
        },
        Ys: function ({ appRegistryKey: e, getMessages: t, toolArgumentsSchema: a, tools: o }) {
          return ({
            completed: i,
            intl: l,
            matchingApp: s,
            toolArguments: c,
            toolResult: n,
            toolKey: r,
            onReadPlainTextResult: d,
          }) => {
            var p, m
            if (
              ((p = s),
              (m = e),
              !(
                null != p &&
                [p.name, p.id, ...(p.pluginDisplayNames ?? [])].some((e) => e.trim().toLowerCase().includes(m))
              ))
            )
              return null
            let _ = o[r]
            if (null == _) {
              let e = t()[`${r}_${i ? "completed" : "active"}`]
              return null == e ? null : l.formatMessage(e)
            }
            let v = (function ({
              intl: e,
              toolArguments: t,
              toolArgumentsSchema: a,
              toolResult: o,
              onReadPlainTextResult: i,
            }) {
              let l = null,
                s = !1
              return {
                intl: e,
                get toolArguments() {
                  if (!s) {
                    let e = a.safeParse(t)
                    ;((l = e.success ? e.data : null), (s = !0))
                  }
                  return l
                },
                toolResult: o,
                onReadPlainTextResult: i,
              }
            })({ intl: l, toolArguments: c, toolArgumentsSchema: a, toolResult: n, onReadPlainTextResult: d })
            return i ? _.completed(v) : _.active(v)
          }
        },
        _p: s,
        el: function (e) {
          let t = {}
          for (let [a, o] of Object.entries(e)) ((t[a] = o ?? ""), (t[`has${i()(a)}`] = null == o ? "no" : "yes"))
          return t
        },
        kF: n,
        lu: c,
        mg: function ({ toolArgumentsSchema: e, tools: t }) {
          return ({ toolArguments: a, toolKey: o }) => {
            let i = t[o]?.approval
            if (null == i) return null
            let l = e.safeParse(a)
            return i(l.success ? l.data : {})
          }
        },
        v9: function ({ getMessages: e, preferredKeys: t }) {
          return {
            active: (t) => {
              let a = e()
              return null != t.toolArguments
                ? t.intl.formatMessage(a.withContext.active)
                : t.intl.formatMessage(a.withoutContext.active)
            },
            completed: (a) => {
              let o = e()
              if (null == a.toolArguments) return a.intl.formatMessage(o.withoutContext.completed)
              let i = (0, l.o)({ preferredKeys: t, toolResult: a.toolResult })
              return null != i
                ? a.intl.formatMessage(o.completedCount, { count: i })
                : a.intl.formatMessage(o.withContext.completed)
            },
          }
        },
        vP: function (e, t, a) {
          return {
            withoutContext: { active: e[`${t}_active`], completed: e[`${t}_completed`] },
            withContext: { active: e[`${t}_active${a}`], completed: e[`${t}_completed${a}`] },
          }
        },
      },
    )
  },
  alO6(e, t, a) {
    let o, i, l, s, c, n, r, d, p, m
    a.d(t, { EP: () => tN, CK: () => tR, xB: () => tG, Il: () => tF, kD: () => tS })
    var _,
      v = a("zFPc"),
      u = a("OZum"),
      g = a("te2R"),
      h = a("H5Qk"),
      f = a("ASxG"),
      C = a("mnR8"),
      y = a("xSzB"),
      M = a("wE2l"),
      A = a("uWou"),
      T = a("DYB3"),
      b = a("LFli"),
      w = a("C4Sc"),
      x = a("aAb3"),
      W = a("R2IA")
    let k = new Map([
        ["angular", "Angular"],
        ["css", "CSS"],
        ["django", "Django"],
        ["html", "HTML"],
        ["javascript", "JavaScript"],
        ["next.js", "Next.js"],
        ["nextjs", "Next.js"],
        ["react", "React"],
        ["svelte", "Svelte"],
        ["typescript", "TypeScript"],
        ["vue", "Vue"],
      ]),
      j = f
        .Ikc({
          componentName: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          label: f
            .YjP()
            .trim()
            .min(1)
            .max(100)
            .optional()
            .catch(void 0),
          source: f
            .YjP()
            .trim()
            .min(1)
            .max(1e3)
            .optional()
            .catch(void 0),
        })
        .strip(),
      P = f
        .Ikc({
          clientFrameworks: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          clientLanguages: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          componentName: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          count: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          description: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          editorType: f
            .k5n(["design", "figjam", "slides"])
            .optional()
            .catch(void 0),
          fileName: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          label: f
            .YjP()
            .trim()
            .min(1)
            .max(100)
            .optional()
            .catch(void 0),
          mappings: f
            .YOg(j)
            .optional()
            .catch(void 0),
          name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          scaleMode: f
            .k5n(["FILL", "FIT", "TILE"])
            .optional()
            .catch(void 0),
          source: f
            .YjP()
            .trim()
            .min(1)
            .max(1e3)
            .optional()
            .catch(void 0),
          title: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          userIntent: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
        })
        .strip(),
      q = {
        add_code_connect_map: (0, W.Jw)(
          () => ({ active: F.add_code_connect_map_active, completed: F.add_code_connect_map_completed }),
          (e) =>
            L(e, {
              fallback: F.add_code_connect_map_approval,
              withContext: F.add_code_connect_map_approvalWithContext,
            }),
        ),
        create_new_file: (0, W.PM)({
          getItemName: (e) => e.fileName,
          getMessages: () => (0, W.vP)(F, "create_new_file", "WithContext"),
          maxPreviewLength: 40,
          approval: function (e) {
            let t = S(e.fileName),
              a = e.editorType
            return null == t && null == a
              ? { descriptor: F.create_new_file_approval }
              : {
                  descriptor: F.create_new_file_approvalWithContext,
                  values: { ...(0, W.el)({ fileName: t }), editorType: a ?? "unknown" },
                }
          },
        }),
        generate_deck: (0, W.Jw)(
          () => ({ active: F.generate_deck_active, completed: F.generate_deck_completed }),
          (e) =>
            G(e.title, {
              detail: e.description ?? e.userIntent,
              fallback: F.generate_deck_approval,
              withContext: F.generate_deck_approvalWithContext,
            }),
        ),
        generate_diagram: (0, W.PM)({
          getItemName: (e) => e.name ?? e.userIntent,
          getMessages: () => (0, W.vP)(F, "generate_diagram", "WithContext"),
          maxPreviewLength: 40,
          approval: (e) =>
            G(e.name, {
              detail: e.userIntent,
              fallback: F.generate_diagram_approval,
              withContext: F.generate_diagram_approvalWithContext,
            }),
        }),
        generate_figma_design: (0, W.Jw)(
          () => ({ active: F.generate_figma_design_active, completed: F.generate_figma_design_completed }),
          () => ({ descriptor: F.generate_figma_design_approval }),
        ),
        get_design_context: (0, W._p)({
          getMessages: () => (0, W.vP)(F, "get_design_context", "WithContext"),
          getValues: ({ toolArguments: e }) => {
            if (null == e) return null
            let t = (function ({ clientFrameworks: e, clientLanguages: t }) {
              let a = D(e)
              if (a.length > 0) return a.join(", ")
              let o = D(t)
              return o.length > 0 ? o.join(", ") : null
            })(e)
            return null == t ? null : { target: t }
          },
        }),
        search_design_system: (0, W.lu)({
          getMessages: () => (0, W.vP)(F, "search_design_system", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        send_code_connect_mappings: (0, W.Jw)(
          () => ({ active: F.send_code_connect_mappings_active, completed: F.send_code_connect_mappings_completed }),
          function (e) {
            let t = e.mappings
            if (null == t || 0 === t.length) return { descriptor: F.send_code_connect_mappings_approval }
            if (1 === t.length)
              return L(t[0] ?? null, {
                fallback: F.send_code_connect_mappings_approval,
                withContext: F.send_code_connect_mappings_approvalWithSingleMapping,
              })
            let a = S(
              t
                .map(({ componentName: e }) => e)
                .filter((e) => null != e)
                .join(", "),
            )
            return {
              descriptor: F.send_code_connect_mappings_approvalWithContext,
              values: { ...(0, W.el)({ componentNames: a }), count: t.length },
            }
          },
        ),
        upload_assets: (0, W.Jw)(
          () => ({ active: F.upload_assets_active, completed: F.upload_assets_completed }),
          function (e) {
            return null == e.count
              ? { descriptor: F.upload_assets_approval }
              : {
                  descriptor: F.upload_assets_approvalWithContext,
                  values: {
                    count: e.count,
                    hasScaleMode: null == e.scaleMode ? "no" : "yes",
                    scaleMode: e.scaleMode ?? "unknown",
                  },
                }
          },
        ),
        use_figma: (0, W.Jw)(
          () => ({ active: F.use_figma_active, completed: F.use_figma_completed }),
          (e) => G(e.description, { fallback: F.use_figma_approval, withContext: F.use_figma_approvalWithContext }),
        ),
      },
      R = (0, W.Ys)({ appRegistryKey: "figma", getMessages: () => F, toolArgumentsSchema: P, tools: q }),
      N = (0, W.mg)({ toolArgumentsSchema: P, tools: q })
    function G(e, { detail: t, fallback: a, withContext: o }) {
      let i = S(e),
        l = S(t)
      return null == i && null == l
        ? { descriptor: a }
        : { descriptor: o, values: (0, W.el)({ detail: l, itemName: i }) }
    }
    function L(e, { fallback: t, withContext: a }) {
      let o = S(e?.componentName),
        i = S(e?.label),
        l = S(e?.source)
      return null == o && null == i && null == l
        ? { descriptor: t }
        : { descriptor: a, values: (0, W.el)({ componentName: o, label: i, source: l }) }
    }
    function S(e) {
      return (0, W.kF)({ maxLength: 40, value: e })
    }
    function D(e) {
      return null == e
        ? []
        : e
            .split(",")
            .map((e) => e.trim())
            .filter((e) => e.length > 0 && "unknown" !== e.toLowerCase())
            .map((e) => k.get(e.toLowerCase()) ?? (0, u.g)(e))
            .filter((e, t, a) => a.indexOf(e) === t)
    }
    let F = (0, h.YK)({
        add_code_connect_map_approval: {
          id: "localConversation.mcpToolApproval.figma.add_code_connect_map.fallback",
          defaultMessage: "Allow Figma to add a Code Connect mapping?",
        },
        add_code_connect_map_approvalWithContext: {
          id: "localConversation.mcpToolApproval.figma.add_code_connect_map.context",
          defaultMessage:
            'Allow Figma to add a Code Connect mapping{hasComponentName, select, yes { for "{componentName}"} other {}}{hasSource, select, yes { from "{source}"} other {}}{hasLabel, select, yes { using {label}} other {}}?',
        },
        create_new_file_approval: {
          id: "localConversation.mcpToolApproval.figma.create_new_file.fallback",
          defaultMessage: "Allow Figma to create a file?",
        },
        create_new_file_approvalWithContext: {
          id: "localConversation.mcpToolApproval.figma.create_new_file.context",
          defaultMessage:
            'Allow Figma to create {editorType, select, design {a design file} figjam {a FigJam board} slides {a slide deck} other {a file}}{hasFileName, select, yes { named "{fileName}"} other {}}?',
        },
        generate_deck_approval: {
          id: "localConversation.mcpToolApproval.figma.generate_deck.fallback",
          defaultMessage: "Allow Figma to generate a slide deck?",
        },
        generate_deck_approvalWithContext: {
          id: "localConversation.mcpToolApproval.figma.generate_deck.context",
          defaultMessage:
            'Allow Figma to generate{hasItemName, select, yes { a slide deck titled "{itemName}"} other { a slide deck}}{hasDetail, select, yes { about "{detail}"} other {}}?',
        },
        generate_diagram_approval: {
          id: "localConversation.mcpToolApproval.figma.generate_diagram.fallback",
          defaultMessage: "Allow Figma to generate a diagram?",
        },
        generate_diagram_approvalWithContext: {
          id: "localConversation.mcpToolApproval.figma.generate_diagram.context",
          defaultMessage:
            'Allow Figma to generate{hasItemName, select, yes { a diagram titled "{itemName}"} other { a diagram}}{hasDetail, select, yes { for "{detail}"} other {}}?',
        },
        generate_figma_design_approval: {
          id: "localConversation.mcpToolApproval.figma.generate_figma_design.fallback",
          defaultMessage: "Allow Figma to import a webpage into a design?",
        },
        send_code_connect_mappings_approval: {
          id: "localConversation.mcpToolApproval.figma.send_code_connect_mappings.fallback",
          defaultMessage: "Allow Figma to save Code Connect mappings?",
        },
        send_code_connect_mappings_approvalWithContext: {
          id: "localConversation.mcpToolApproval.figma.send_code_connect_mappings.context",
          defaultMessage:
            'Allow Figma to save {count, plural, one {a Code Connect mapping} other {{count, number} Code Connect mappings}}{hasComponentNames, select, yes { for "{componentNames}"} other {}}?',
        },
        send_code_connect_mappings_approvalWithSingleMapping: {
          id: "localConversation.mcpToolApproval.figma.send_code_connect_mappings.singleMapping",
          defaultMessage:
            'Allow Figma to save a Code Connect mapping{hasComponentName, select, yes { for "{componentName}"} other {}}{hasSource, select, yes { from "{source}"} other {}}{hasLabel, select, yes { using {label}} other {}}?',
        },
        upload_assets_approval: {
          id: "localConversation.mcpToolApproval.figma.upload_assets.fallback",
          defaultMessage: "Allow Figma to upload assets?",
        },
        upload_assets_approvalWithContext: {
          id: "localConversation.mcpToolApproval.figma.upload_assets.context",
          defaultMessage:
            "Allow Figma to upload {count, plural, one {an asset} other {{count, number} assets}}{hasScaleMode, select, yes { using {scaleMode, select, FILL {fill} FIT {fit} TILE {tile} other {custom}} image scaling} other {}}?",
        },
        use_figma_approval: {
          id: "localConversation.mcpToolApproval.figma.use_figma.fallback",
          defaultMessage: "Allow Figma to make changes to a design?",
        },
        use_figma_approvalWithContext: {
          id: "localConversation.mcpToolApproval.figma.use_figma.context",
          defaultMessage: 'Allow Figma to make this design change: "{itemName}"?',
        },
        add_code_connect_map_active: {
          id: "localConversation.mcpToolActivity.figma.add_code_connect_map.active",
          defaultMessage: "Adding Code Connect mapping",
        },
        add_code_connect_map_completed: {
          id: "localConversation.mcpToolActivity.figma.add_code_connect_map.completed",
          defaultMessage: "Added Code Connect mapping",
        },
        create_new_file_active: {
          id: "localConversation.mcpToolActivity.figma.create_new_file.active",
          defaultMessage: "Creating Figma file",
        },
        create_new_file_completed: {
          id: "localConversation.mcpToolActivity.figma.create_new_file.completed",
          defaultMessage: "Created Figma file",
        },
        download_assets_active: {
          id: "localConversation.mcpToolActivity.figma.download_assets.active",
          defaultMessage: "Downloading assets",
        },
        download_assets_completed: {
          id: "localConversation.mcpToolActivity.figma.download_assets.completed",
          defaultMessage: "Downloaded assets",
        },
        generate_deck_active: {
          id: "localConversation.mcpToolActivity.figma.generate_deck.active",
          defaultMessage: "Generating deck",
        },
        generate_deck_completed: {
          id: "localConversation.mcpToolActivity.figma.generate_deck.completed",
          defaultMessage: "Generated deck",
        },
        generate_diagram_active: {
          id: "localConversation.mcpToolActivity.figma.generate_diagram.active",
          defaultMessage: "Generating diagram",
        },
        generate_diagram_completed: {
          id: "localConversation.mcpToolActivity.figma.generate_diagram.completed",
          defaultMessage: "Generated diagram",
        },
        generate_figma_design_active: {
          id: "localConversation.mcpToolActivity.figma.generate_figma_design.active",
          defaultMessage: "Generating Figma design",
        },
        generate_figma_design_completed: {
          id: "localConversation.mcpToolActivity.figma.generate_figma_design.completed",
          defaultMessage: "Generated Figma design",
        },
        get_code_connect_map_active: {
          id: "localConversation.mcpToolActivity.figma.get_code_connect_map.active",
          defaultMessage: "Getting Code Connect mapping",
        },
        get_code_connect_map_completed: {
          id: "localConversation.mcpToolActivity.figma.get_code_connect_map.completed",
          defaultMessage: "Got Code Connect mapping",
        },
        get_code_connect_suggestions_active: {
          id: "localConversation.mcpToolActivity.figma.get_code_connect_suggestions.active",
          defaultMessage: "Getting Code Connect suggestions",
        },
        get_code_connect_suggestions_completed: {
          id: "localConversation.mcpToolActivity.figma.get_code_connect_suggestions.completed",
          defaultMessage: "Got Code Connect suggestions",
        },
        get_context_for_code_connect_active: {
          id: "localConversation.mcpToolActivity.figma.get_context_for_code_connect.active",
          defaultMessage: "Getting Code Connect context",
        },
        get_context_for_code_connect_completed: {
          id: "localConversation.mcpToolActivity.figma.get_context_for_code_connect.completed",
          defaultMessage: "Got Code Connect context",
        },
        get_design_context_active: {
          id: "localConversation.mcpToolActivity.figma.get_design_context.active",
          defaultMessage: "Getting design context",
        },
        get_design_context_completed: {
          id: "localConversation.mcpToolActivity.figma.get_design_context.completed",
          defaultMessage: "Got design context",
        },
        get_figjam_active: {
          id: "localConversation.mcpToolActivity.figma.get_figjam.active",
          defaultMessage: "Getting FigJam",
        },
        get_figjam_completed: {
          id: "localConversation.mcpToolActivity.figma.get_figjam.completed",
          defaultMessage: "Got FigJam",
        },
        get_libraries_active: {
          id: "localConversation.mcpToolActivity.figma.get_libraries.active",
          defaultMessage: "Getting libraries",
        },
        get_libraries_completed: {
          id: "localConversation.mcpToolActivity.figma.get_libraries.completed",
          defaultMessage: "Got libraries",
        },
        get_metadata_active: {
          id: "localConversation.mcpToolActivity.figma.get_metadata.active",
          defaultMessage: "Getting metadata",
        },
        get_metadata_completed: {
          id: "localConversation.mcpToolActivity.figma.get_metadata.completed",
          defaultMessage: "Got metadata",
        },
        get_motion_context_active: {
          id: "localConversation.mcpToolActivity.figma.get_motion_context.active",
          defaultMessage: "Getting motion context",
        },
        get_motion_context_completed: {
          id: "localConversation.mcpToolActivity.figma.get_motion_context.completed",
          defaultMessage: "Got motion context",
        },
        get_screenshot_active: {
          id: "localConversation.mcpToolActivity.figma.get_screenshot.active",
          defaultMessage: "Getting screenshot",
        },
        get_screenshot_completed: {
          id: "localConversation.mcpToolActivity.figma.get_screenshot.completed",
          defaultMessage: "Got screenshot",
        },
        get_variable_defs_active: {
          id: "localConversation.mcpToolActivity.figma.get_variable_defs.active",
          defaultMessage: "Getting variable definitions",
        },
        get_variable_defs_completed: {
          id: "localConversation.mcpToolActivity.figma.get_variable_defs.completed",
          defaultMessage: "Got variable definitions",
        },
        search_design_system_active: {
          id: "localConversation.mcpToolActivity.figma.search_design_system.active",
          defaultMessage: "Searching design system",
        },
        search_design_system_completed: {
          id: "localConversation.mcpToolActivity.figma.search_design_system.completed",
          defaultMessage: "Searched design system",
        },
        send_code_connect_mappings_active: {
          id: "localConversation.mcpToolActivity.figma.send_code_connect_mappings.active",
          defaultMessage: "Saving Code Connect mappings",
        },
        send_code_connect_mappings_completed: {
          id: "localConversation.mcpToolActivity.figma.send_code_connect_mappings.completed",
          defaultMessage: "Saved Code Connect mappings",
        },
        upload_assets_active: {
          id: "localConversation.mcpToolActivity.figma.upload_assets.active",
          defaultMessage: "Uploading assets",
        },
        upload_assets_completed: {
          id: "localConversation.mcpToolActivity.figma.upload_assets.completed",
          defaultMessage: "Uploaded assets",
        },
        use_figma_active: {
          id: "localConversation.mcpToolActivity.figma.use_figma.active",
          defaultMessage: "Working in Figma",
        },
        use_figma_completed: {
          id: "localConversation.mcpToolActivity.figma.use_figma.completed",
          defaultMessage: "Worked in Figma",
        },
        create_new_file_activeWithContext: {
          id: "localConversation.mcpToolActivity.figma.create_new_file.activeWithContext",
          defaultMessage: 'Creating Figma file "{itemName}"',
        },
        create_new_file_completedWithContext: {
          id: "localConversation.mcpToolActivity.figma.create_new_file.completedWithContext",
          defaultMessage: 'Created Figma file "{itemName}"',
        },
        generate_diagram_activeWithContext: {
          id: "localConversation.mcpToolActivity.figma.generate_diagram.activeWithContext",
          defaultMessage: 'Generating diagram "{itemName}"',
        },
        generate_diagram_completedWithContext: {
          id: "localConversation.mcpToolActivity.figma.generate_diagram.completedWithContext",
          defaultMessage: 'Generated diagram "{itemName}"',
        },
        get_design_context_activeWithContext: {
          id: "localConversation.mcpToolActivity.figma.get_design_context.activeWithContext",
          defaultMessage: "Getting design context for {target}",
        },
        get_design_context_completedWithContext: {
          id: "localConversation.mcpToolActivity.figma.get_design_context.completedWithContext",
          defaultMessage: "Got design context for {target}",
        },
        search_design_system_activeWithQuery: {
          id: "localConversation.mcpToolActivity.figma.search_design_system.activeWithQuery",
          defaultMessage: 'Searching design system "{query}"',
        },
        search_design_system_completedWithQuery: {
          id: "localConversation.mcpToolActivity.figma.search_design_system.completedWithQuery",
          defaultMessage: 'Searched design system "{query}"',
        },
      }),
      I = f
        .YjP()
        .trim()
        .min(1)
        .max(120)
        .optional()
        .catch(void 0),
      V = f
        .Ikc({
          issue_number: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          pr_number: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          pull_number: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          reaction: f
            .YjP()
            .trim()
            .min(1)
            .max(24)
            .regex(/^[a-z0-9_+-]+$/i)
            .optional()
            .catch(void 0),
          repo_full_name: I,
          repository_full_name: I,
          title: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
        })
        .strip(),
      Y = f
        .YjP()
        .trim()
        .min(1)
        .optional()
        .catch(void 0),
      U = f
        .YjP()
        .optional()
        .catch(void 0),
      O = f
        .YOg(f.YjP().trim().min(1).max(200))
        .max(20)
        .optional()
        .catch(void 0),
      $ = f
        .Ikc({
          action: f
            .k5n(["COMMENT", "APPROVE", "REQUEST_CHANGES"])
            .optional()
            .catch(void 0),
          assignees: O,
          base: Y,
          base_branch: Y,
          base_ref: Y,
          body: U,
          branch: Y,
          branch_name: Y,
          comment: U,
          draft: f
            .zMY()
            .optional()
            .catch(void 0),
          force: f
            .zMY()
            .optional()
            .catch(void 0),
          head: Y,
          head_branch: Y,
          head_repo: Y,
          issue: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          issue_number: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          label: Y,
          labels: O,
          merge_method: f
            .k5n(["merge", "squash", "rebase"])
            .optional()
            .catch(void 0),
          milestone: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          message: U,
          path: Y,
          pr_number: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          reaction: f
            .YjP()
            .trim()
            .min(1)
            .max(24)
            .regex(/^[a-z0-9_+-]+$/i)
            .optional()
            .catch(void 0),
          repo_full_name: Y,
          repository_full_name: Y,
          review: U,
          reviewers: O,
          state: f
            .k5n(["open", "closed"])
            .optional()
            .catch(void 0),
          team_reviewers: O,
          title: Y,
        })
        .strip(),
      Q = {
        add_issue_assignees: B({ getMessages: () => (0, W.vP)(K, "add_issue_assignees", "WithContext") }),
        add_issue_labels: B({ getMessages: () => (0, W.vP)(K, "add_issue_labels", "WithContext") }),
        add_reaction_to_issue_comment: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "add_reaction_to_issue_comment", "WithReactionOnly"),
          getValue: (e) => e.reaction?.replaceAll("_", " "),
          maxPreviewLength: 24,
          valueName: "reaction",
        }),
        add_reaction_to_pr: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "add_reaction_to_pr", "WithReactionOnly"),
          getValue: (e) => e.reaction?.replaceAll("_", " "),
          maxPreviewLength: 24,
          valueName: "reaction",
        }),
        add_reaction_to_pr_review_comment: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "add_reaction_to_pr_review_comment", "WithReactionOnly"),
          getValue: (e) => e.reaction?.replaceAll("_", " "),
          maxPreviewLength: 24,
          valueName: "reaction",
        }),
        convert_pull_request_to_draft: B({
          getMessages: () => (0, W.vP)(K, "convert_pull_request_to_draft", "WithContext"),
        }),
        create_branch: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "create_branch", "WithRepository"),
          getValue: (e) => e.repo_full_name ?? e.repository_full_name,
          maxPreviewLength: 40,
          valueName: "repository",
        }),
        create_issue: (0, W.PM)({
          getItemName: (e) => e.title,
          getMessages: () => (0, W.vP)(K, "create_issue", "WithTitle"),
          maxPreviewLength: 40,
        }),
        create_pull_request: (0, W.PM)({
          getItemName: (e) => e.title,
          getMessages: () => (0, W.vP)(K, "create_pull_request", "WithTitle"),
          maxPreviewLength: 40,
        }),
        fetch: (0, W.Jw)(() => ({ active: K.fetch_file_active, completed: K.fetch_file_completed })),
        fetch_issue: B({ getMessages: () => (0, W.vP)(K, "fetch_issue", "WithContext") }),
        fetch_issue_comments: B({ getMessages: () => (0, W.vP)(K, "fetch_issue_comments", "WithContext") }),
        fetch_pr: B({ getMessages: () => (0, W.vP)(K, "fetch_pr", "WithContext") }),
        fetch_pr_comments: B({ getMessages: () => (0, W.vP)(K, "fetch_pr_comments", "WithContext") }),
        get_pr_info: B({ getMessages: () => (0, W.vP)(K, "get_pr_info", "WithContext") }),
        label_pr: B({ getMessages: () => (0, W.vP)(K, "label_pr", "WithContext") }),
        list_repositories_by_affiliation: (0, W.Jw)(() => ({
          active: K.list_repositories_active,
          completed: K.list_repositories_completed,
        })),
        list_repositories_by_installation: (0, W.Jw)(() => ({
          active: K.list_repositories_active,
          completed: K.list_repositories_completed,
        })),
        mark_pull_request_ready_for_review: B({
          getMessages: () => (0, W.vP)(K, "mark_pull_request_ready_for_review", "WithContext"),
        }),
        merge_pull_request: B({ getMessages: () => (0, W.vP)(K, "merge_pull_request", "WithContext") }),
        remove_issue_assignees: B({ getMessages: () => (0, W.vP)(K, "remove_issue_assignees", "WithContext") }),
        remove_issue_label: B({ getMessages: () => (0, W.vP)(K, "remove_issue_label", "WithContext") }),
        request_pull_request_reviewers: B({
          getMessages: () => (0, W.vP)(K, "request_pull_request_reviewers", "WithContext"),
        }),
        search: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "search", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search_branches: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "search_branches", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search_commits: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "search_commits", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search_installed_repositories_streaming: (0, W.Jw)(() => ({
          active: K.search_repositories_active,
          completed: K.search_repositories_completed,
        })),
        search_installed_repositories_v2: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "search_repositories", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search_issues: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "search_issues", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search_prs: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "search_prs", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search_repositories: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "search_repositories", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        update_issue: B({ getMessages: () => (0, W.vP)(K, "update_issue", "WithContext") }),
        update_pull_request: B({ getMessages: () => (0, W.vP)(K, "update_pull_request", "WithContext") }),
        update_ref: (0, W.lu)({
          getMessages: () => (0, W.vP)(K, "update_ref", "WithRepository"),
          getValue: (e) => e.repo_full_name ?? e.repository_full_name,
          maxPreviewLength: 40,
          valueName: "repository",
        }),
      },
      z = (0, W.Ys)({ appRegistryKey: "github", getMessages: () => K, toolArgumentsSchema: V, tools: Q })
    function H(e) {
      return (0, W.kF)({ maxLength: 40, value: e }) ?? ""
    }
    function E(e) {
      return H(e?.join(", "))
    }
    function J(e) {
      return null == e || "" === e ? "no" : "yes"
    }
    function B({ getMessages: e }) {
      return (0, W._p)({
        getMessages: e,
        getValues: ({ toolArguments: e }) =>
          null == e
            ? null
            : (function (e) {
                let t,
                  a,
                  o = e.repo_full_name ?? e.repository_full_name,
                  i = e.pr_number ?? e.pull_number
                if (null != i) ((t = null == o ? "pullRequest" : "repositoryPullRequest"), (a = i))
                else {
                  if (null == e.issue_number) return null
                  ;((t = null == o ? "issue" : "repositoryIssue"), (a = e.issue_number))
                }
                return { contextType: t, number: `${a}`, repository: o ?? "" }
              })(e),
      })
    }
    let K = (0, h.YK)({
        add_comment_to_issue_active: {
          id: "localConversation.mcpToolActivity.github.add_comment_to_issue.active",
          defaultMessage: "Adding comment",
        },
        add_comment_to_issue_completed: {
          id: "localConversation.mcpToolActivity.github.add_comment_to_issue.completed",
          defaultMessage: "Added comment",
        },
        add_issue_assignees_active: {
          id: "localConversation.mcpToolActivity.github.add_issue_assignees.active",
          defaultMessage: "Adding issue assignees",
        },
        add_issue_assignees_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.add_issue_assignees.activeWithContext",
          defaultMessage:
            "Adding issue assignees {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        add_issue_assignees_completed: {
          id: "localConversation.mcpToolActivity.github.add_issue_assignees.completed",
          defaultMessage: "Added issue assignees",
        },
        add_issue_assignees_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.add_issue_assignees.completedWithContext",
          defaultMessage:
            "Added issue assignees {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        add_issue_labels_active: {
          id: "localConversation.mcpToolActivity.github.add_issue_labels.active",
          defaultMessage: "Adding issue labels",
        },
        add_issue_labels_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.add_issue_labels.activeWithContext",
          defaultMessage:
            "Adding issue labels {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        add_issue_labels_completed: {
          id: "localConversation.mcpToolActivity.github.add_issue_labels.completed",
          defaultMessage: "Added issue labels",
        },
        add_issue_labels_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.add_issue_labels.completedWithContext",
          defaultMessage:
            "Added issue labels {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        add_reaction_to_issue_comment_active: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_issue_comment.active",
          defaultMessage: "Adding reaction to comment",
        },
        add_reaction_to_issue_comment_activeWithReactionOnly: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_issue_comment.activeWithReactionOnly",
          defaultMessage: "Adding {reaction} reaction to comment",
        },
        add_reaction_to_issue_comment_completed: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_issue_comment.completed",
          defaultMessage: "Added reaction to comment",
        },
        add_reaction_to_issue_comment_completedWithReactionOnly: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_issue_comment.completedWithReactionOnly",
          defaultMessage: "Added {reaction} reaction to comment",
        },
        add_reaction_to_pr_active: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_pr.active",
          defaultMessage: "Adding reaction to pull request",
        },
        add_reaction_to_pr_activeWithReactionOnly: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_pr.activeWithReactionOnly",
          defaultMessage: "Adding {reaction} reaction to pull request",
        },
        add_reaction_to_pr_completed: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_pr.completed",
          defaultMessage: "Added reaction to pull request",
        },
        add_reaction_to_pr_completedWithReactionOnly: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_pr.completedWithReactionOnly",
          defaultMessage: "Added {reaction} reaction to pull request",
        },
        add_reaction_to_pr_review_comment_active: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_pr_review_comment.active",
          defaultMessage: "Adding reaction to review comment",
        },
        add_reaction_to_pr_review_comment_activeWithReactionOnly: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_pr_review_comment.activeWithReactionOnly",
          defaultMessage: "Adding {reaction} reaction to review comment",
        },
        add_reaction_to_pr_review_comment_completed: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_pr_review_comment.completed",
          defaultMessage: "Added reaction to review comment",
        },
        add_reaction_to_pr_review_comment_completedWithReactionOnly: {
          id: "localConversation.mcpToolActivity.github.add_reaction_to_pr_review_comment.completedWithReactionOnly",
          defaultMessage: "Added {reaction} reaction to review comment",
        },
        add_review_to_pr_active: {
          id: "localConversation.mcpToolActivity.github.add_review_to_pr.active",
          defaultMessage: "Adding review",
        },
        add_review_to_pr_completed: {
          id: "localConversation.mcpToolActivity.github.add_review_to_pr.completed",
          defaultMessage: "Added review",
        },
        check_repo_initialized_active: {
          id: "localConversation.mcpToolActivity.github.check_repo_initialized.active",
          defaultMessage: "Checking repository setup",
        },
        check_repo_initialized_completed: {
          id: "localConversation.mcpToolActivity.github.check_repo_initialized.completed",
          defaultMessage: "Checked repository setup",
        },
        compare_commits_active: {
          id: "localConversation.mcpToolActivity.github.compare_commits.active",
          defaultMessage: "Comparing commits",
        },
        compare_commits_completed: {
          id: "localConversation.mcpToolActivity.github.compare_commits.completed",
          defaultMessage: "Compared commits",
        },
        convert_pull_request_to_draft_active: {
          id: "localConversation.mcpToolActivity.github.convert_pull_request_to_draft.active",
          defaultMessage: "Converting pull request to draft",
        },
        convert_pull_request_to_draft_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.convert_pull_request_to_draft.activeWithContext",
          defaultMessage:
            "Converting pull request to draft {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        convert_pull_request_to_draft_completed: {
          id: "localConversation.mcpToolActivity.github.convert_pull_request_to_draft.completed",
          defaultMessage: "Converted pull request to draft",
        },
        convert_pull_request_to_draft_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.convert_pull_request_to_draft.completedWithContext",
          defaultMessage:
            "Converted pull request to draft {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        create_blob_active: {
          id: "localConversation.mcpToolActivity.github.create_blob.active",
          defaultMessage: "Creating blob",
        },
        create_blob_completed: {
          id: "localConversation.mcpToolActivity.github.create_blob.completed",
          defaultMessage: "Created blob",
        },
        create_branch_active: {
          id: "localConversation.mcpToolActivity.github.create_branch.active",
          defaultMessage: "Creating branch",
        },
        create_branch_activeWithRepository: {
          id: "localConversation.mcpToolActivity.github.create_branch.activeWithRepository",
          defaultMessage: "Creating branch in {repository}",
        },
        create_branch_completed: {
          id: "localConversation.mcpToolActivity.github.create_branch.completed",
          defaultMessage: "Created branch",
        },
        create_branch_completedWithRepository: {
          id: "localConversation.mcpToolActivity.github.create_branch.completedWithRepository",
          defaultMessage: "Created branch in {repository}",
        },
        create_commit_active: {
          id: "localConversation.mcpToolActivity.github.create_commit.active",
          defaultMessage: "Creating commit",
        },
        create_commit_completed: {
          id: "localConversation.mcpToolActivity.github.create_commit.completed",
          defaultMessage: "Created commit",
        },
        create_file_active: {
          id: "localConversation.mcpToolActivity.github.create_file.active",
          defaultMessage: "Creating file",
        },
        create_file_completed: {
          id: "localConversation.mcpToolActivity.github.create_file.completed",
          defaultMessage: "Created file",
        },
        create_issue_active: {
          id: "localConversation.mcpToolActivity.github.create_issue.active",
          defaultMessage: "Creating issue",
        },
        create_issue_activeWithTitle: {
          id: "localConversation.mcpToolActivity.github.create_issue.activeWithTitle",
          defaultMessage: 'Creating issue "{itemName}"',
        },
        create_issue_completed: {
          id: "localConversation.mcpToolActivity.github.create_issue.completed",
          defaultMessage: "Created issue",
        },
        create_issue_completedWithTitle: {
          id: "localConversation.mcpToolActivity.github.create_issue.completedWithTitle",
          defaultMessage: 'Created issue "{itemName}"',
        },
        create_pull_request_active: {
          id: "localConversation.mcpToolActivity.github.create_pull_request.active",
          defaultMessage: "Opening pull request",
        },
        create_pull_request_activeWithTitle: {
          id: "localConversation.mcpToolActivity.github.create_pull_request.activeWithTitle",
          defaultMessage: 'Opening pull request "{itemName}"',
        },
        create_pull_request_completed: {
          id: "localConversation.mcpToolActivity.github.create_pull_request.completed",
          defaultMessage: "Opened pull request",
        },
        create_pull_request_completedWithTitle: {
          id: "localConversation.mcpToolActivity.github.create_pull_request.completedWithTitle",
          defaultMessage: 'Opened pull request "{itemName}"',
        },
        create_tree_active: {
          id: "localConversation.mcpToolActivity.github.create_tree.active",
          defaultMessage: "Creating tree",
        },
        create_tree_completed: {
          id: "localConversation.mcpToolActivity.github.create_tree.completed",
          defaultMessage: "Created tree",
        },
        delete_file_active: {
          id: "localConversation.mcpToolActivity.github.delete_file.active",
          defaultMessage: "Deleting file",
        },
        delete_file_completed: {
          id: "localConversation.mcpToolActivity.github.delete_file.completed",
          defaultMessage: "Deleted file",
        },
        download_user_content_active: {
          id: "localConversation.mcpToolActivity.github.download_user_content.active",
          defaultMessage: "Downloading content",
        },
        download_user_content_completed: {
          id: "localConversation.mcpToolActivity.github.download_user_content.completed",
          defaultMessage: "Downloaded content",
        },
        download_workflow_artifact_active: {
          id: "localConversation.mcpToolActivity.github.download_workflow_artifact.active",
          defaultMessage: "Downloading workflow artifact",
        },
        download_workflow_artifact_completed: {
          id: "localConversation.mcpToolActivity.github.download_workflow_artifact.completed",
          defaultMessage: "Downloaded workflow artifact",
        },
        enable_auto_merge_active: {
          id: "localConversation.mcpToolActivity.github.enable_auto_merge.active",
          defaultMessage: "Enabling auto-merge",
        },
        enable_auto_merge_completed: {
          id: "localConversation.mcpToolActivity.github.enable_auto_merge.completed",
          defaultMessage: "Enabled auto-merge",
        },
        fetch_blob_active: {
          id: "localConversation.mcpToolActivity.github.fetch_blob.active",
          defaultMessage: "Fetching blob",
        },
        fetch_blob_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_blob.completed",
          defaultMessage: "Fetched blob",
        },
        fetch_commit_active: {
          id: "localConversation.mcpToolActivity.github.fetch_commit.active",
          defaultMessage: "Fetching commit",
        },
        fetch_commit_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_commit.completed",
          defaultMessage: "Fetched commit",
        },
        fetch_commit_workflow_runs_active: {
          id: "localConversation.mcpToolActivity.github.fetch_commit_workflow_runs.active",
          defaultMessage: "Fetching commit workflow runs",
        },
        fetch_commit_workflow_runs_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_commit_workflow_runs.completed",
          defaultMessage: "Fetched commit workflow runs",
        },
        fetch_file_active: {
          id: "localConversation.mcpToolActivity.github.fetch_file.active",
          defaultMessage: "Fetching file",
        },
        fetch_file_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_file.completed",
          defaultMessage: "Fetched file",
        },
        fetch_issue_active: {
          id: "localConversation.mcpToolActivity.github.fetch_issue.active",
          defaultMessage: "Fetching issue",
        },
        fetch_issue_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.fetch_issue.activeWithContext",
          defaultMessage:
            "Fetching issue {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        fetch_issue_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_issue.completed",
          defaultMessage: "Fetched issue",
        },
        fetch_issue_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.fetch_issue.completedWithContext",
          defaultMessage:
            "Fetched issue {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        fetch_issue_comments_active: {
          id: "localConversation.mcpToolActivity.github.fetch_issue_comments.active",
          defaultMessage: "Fetching issue comments",
        },
        fetch_issue_comments_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.fetch_issue_comments.activeWithContext",
          defaultMessage:
            "Fetching issue comments {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        fetch_issue_comments_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_issue_comments.completed",
          defaultMessage: "Fetched issue comments",
        },
        fetch_issue_comments_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.fetch_issue_comments.completedWithContext",
          defaultMessage:
            "Fetched issue comments {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        fetch_pr_active: {
          id: "localConversation.mcpToolActivity.github.fetch_pr.active",
          defaultMessage: "Fetching pull request",
        },
        fetch_pr_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.fetch_pr.activeWithContext",
          defaultMessage:
            "Fetching pull request {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        fetch_pr_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_pr.completed",
          defaultMessage: "Fetched pull request",
        },
        fetch_pr_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.fetch_pr.completedWithContext",
          defaultMessage:
            "Fetched pull request {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        fetch_pr_comments_active: {
          id: "localConversation.mcpToolActivity.github.fetch_pr_comments.active",
          defaultMessage: "Fetching pull request comments",
        },
        fetch_pr_comments_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.fetch_pr_comments.activeWithContext",
          defaultMessage:
            "Fetching pull request comments {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        fetch_pr_comments_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_pr_comments.completed",
          defaultMessage: "Fetched pull request comments",
        },
        fetch_pr_comments_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.fetch_pr_comments.completedWithContext",
          defaultMessage:
            "Fetched pull request comments {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        fetch_pr_file_patch_active: {
          id: "localConversation.mcpToolActivity.github.fetch_pr_file_patch.active",
          defaultMessage: "Fetching file patch",
        },
        fetch_pr_file_patch_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_pr_file_patch.completed",
          defaultMessage: "Fetched file patch",
        },
        fetch_pr_patch_active: {
          id: "localConversation.mcpToolActivity.github.fetch_pr_patch.active",
          defaultMessage: "Fetching pull request patch",
        },
        fetch_pr_patch_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_pr_patch.completed",
          defaultMessage: "Fetched pull request patch",
        },
        fetch_workflow_job_logs_active: {
          id: "localConversation.mcpToolActivity.github.fetch_workflow_job_logs.active",
          defaultMessage: "Fetching workflow job logs",
        },
        fetch_workflow_job_logs_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_workflow_job_logs.completed",
          defaultMessage: "Fetched workflow job logs",
        },
        fetch_workflow_job_steps_active: {
          id: "localConversation.mcpToolActivity.github.fetch_workflow_job_steps.active",
          defaultMessage: "Fetching workflow job steps",
        },
        fetch_workflow_job_steps_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_workflow_job_steps.completed",
          defaultMessage: "Fetched workflow job steps",
        },
        fetch_workflow_run_artifacts_active: {
          id: "localConversation.mcpToolActivity.github.fetch_workflow_run_artifacts.active",
          defaultMessage: "Fetching workflow run artifacts",
        },
        fetch_workflow_run_artifacts_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_workflow_run_artifacts.completed",
          defaultMessage: "Fetched workflow run artifacts",
        },
        fetch_workflow_run_jobs_active: {
          id: "localConversation.mcpToolActivity.github.fetch_workflow_run_jobs.active",
          defaultMessage: "Fetching workflow run jobs",
        },
        fetch_workflow_run_jobs_completed: {
          id: "localConversation.mcpToolActivity.github.fetch_workflow_run_jobs.completed",
          defaultMessage: "Fetched workflow run jobs",
        },
        get_commit_combined_status_active: {
          id: "localConversation.mcpToolActivity.github.get_commit_combined_status.active",
          defaultMessage: "Getting commit status",
        },
        get_commit_combined_status_completed: {
          id: "localConversation.mcpToolActivity.github.get_commit_combined_status.completed",
          defaultMessage: "Got commit status",
        },
        get_issue_comment_reactions_active: {
          id: "localConversation.mcpToolActivity.github.get_issue_comment_reactions.active",
          defaultMessage: "Getting comment reactions",
        },
        get_issue_comment_reactions_completed: {
          id: "localConversation.mcpToolActivity.github.get_issue_comment_reactions.completed",
          defaultMessage: "Got comment reactions",
        },
        get_pr_diff_active: {
          id: "localConversation.mcpToolActivity.github.get_pr_diff.active",
          defaultMessage: "Getting pull request diff",
        },
        get_pr_diff_completed: {
          id: "localConversation.mcpToolActivity.github.get_pr_diff.completed",
          defaultMessage: "Got pull request diff",
        },
        get_pr_info_active: {
          id: "localConversation.mcpToolActivity.github.get_pr_info.active",
          defaultMessage: "Getting pull request info",
        },
        get_pr_info_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.get_pr_info.activeWithContext",
          defaultMessage:
            "Getting pull request info {contextType, select, repositoryPullRequest {for {repository}#{number}} pullRequest {for PR #{number}} other {}}",
        },
        get_pr_info_completed: {
          id: "localConversation.mcpToolActivity.github.get_pr_info.completed",
          defaultMessage: "Got pull request info",
        },
        get_pr_info_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.get_pr_info.completedWithContext",
          defaultMessage:
            "Got pull request info {contextType, select, repositoryPullRequest {for {repository}#{number}} pullRequest {for PR #{number}} other {}}",
        },
        get_pr_reactions_active: {
          id: "localConversation.mcpToolActivity.github.get_pr_reactions.active",
          defaultMessage: "Getting pull request reactions",
        },
        get_pr_reactions_completed: {
          id: "localConversation.mcpToolActivity.github.get_pr_reactions.completed",
          defaultMessage: "Got pull request reactions",
        },
        get_pr_review_comment_reactions_active: {
          id: "localConversation.mcpToolActivity.github.get_pr_review_comment_reactions.active",
          defaultMessage: "Getting review comment reactions",
        },
        get_pr_review_comment_reactions_completed: {
          id: "localConversation.mcpToolActivity.github.get_pr_review_comment_reactions.completed",
          defaultMessage: "Got review comment reactions",
        },
        get_profile_active: {
          id: "localConversation.mcpToolActivity.github.get_profile.active",
          defaultMessage: "Getting profile",
        },
        get_profile_completed: {
          id: "localConversation.mcpToolActivity.github.get_profile.completed",
          defaultMessage: "Got profile",
        },
        get_repo_active: {
          id: "localConversation.mcpToolActivity.github.get_repo.active",
          defaultMessage: "Getting repository",
        },
        get_repo_completed: {
          id: "localConversation.mcpToolActivity.github.get_repo.completed",
          defaultMessage: "Got repository",
        },
        get_repo_collaborator_permission_active: {
          id: "localConversation.mcpToolActivity.github.get_repo_collaborator_permission.active",
          defaultMessage: "Getting repository permissions",
        },
        get_repo_collaborator_permission_completed: {
          id: "localConversation.mcpToolActivity.github.get_repo_collaborator_permission.completed",
          defaultMessage: "Got repository permissions",
        },
        get_user_login_active: {
          id: "localConversation.mcpToolActivity.github.get_user_login.active",
          defaultMessage: "Getting username",
        },
        get_user_login_completed: {
          id: "localConversation.mcpToolActivity.github.get_user_login.completed",
          defaultMessage: "Got username",
        },
        get_users_recent_prs_in_repo_active: {
          id: "localConversation.mcpToolActivity.github.get_users_recent_prs_in_repo.active",
          defaultMessage: "Listing recent pull requests",
        },
        get_users_recent_prs_in_repo_completed: {
          id: "localConversation.mcpToolActivity.github.get_users_recent_prs_in_repo.completed",
          defaultMessage: "Listed recent pull requests",
        },
        label_pr_active: {
          id: "localConversation.mcpToolActivity.github.label_pr.active",
          defaultMessage: "Labeling pull request",
        },
        label_pr_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.label_pr.activeWithContext",
          defaultMessage:
            "Labeling pull request {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        label_pr_completed: {
          id: "localConversation.mcpToolActivity.github.label_pr.completed",
          defaultMessage: "Labeled pull request",
        },
        label_pr_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.label_pr.completedWithContext",
          defaultMessage:
            "Labeled pull request {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        list_installations_active: {
          id: "localConversation.mcpToolActivity.github.list_installations.active",
          defaultMessage: "Listing installations",
        },
        list_installations_completed: {
          id: "localConversation.mcpToolActivity.github.list_installations.completed",
          defaultMessage: "Listed installations",
        },
        list_installed_accounts_active: {
          id: "localConversation.mcpToolActivity.github.list_installed_accounts.active",
          defaultMessage: "Listing installed accounts",
        },
        list_installed_accounts_completed: {
          id: "localConversation.mcpToolActivity.github.list_installed_accounts.completed",
          defaultMessage: "Listed installed accounts",
        },
        list_pr_changed_filenames_active: {
          id: "localConversation.mcpToolActivity.github.list_pr_changed_filenames.active",
          defaultMessage: "Listing changed files",
        },
        list_pr_changed_filenames_completed: {
          id: "localConversation.mcpToolActivity.github.list_pr_changed_filenames.completed",
          defaultMessage: "Listed changed files",
        },
        list_pull_request_review_threads_active: {
          id: "localConversation.mcpToolActivity.github.list_pull_request_review_threads.active",
          defaultMessage: "Listing pull request review threads",
        },
        list_pull_request_review_threads_completed: {
          id: "localConversation.mcpToolActivity.github.list_pull_request_review_threads.completed",
          defaultMessage: "Listed pull request review threads",
        },
        list_pull_request_reviews_active: {
          id: "localConversation.mcpToolActivity.github.list_pull_request_reviews.active",
          defaultMessage: "Listing pull request reviews",
        },
        list_pull_request_reviews_completed: {
          id: "localConversation.mcpToolActivity.github.list_pull_request_reviews.completed",
          defaultMessage: "Listed pull request reviews",
        },
        list_recent_issues_active: {
          id: "localConversation.mcpToolActivity.github.list_recent_issues.active",
          defaultMessage: "Listing recent issues",
        },
        list_recent_issues_completed: {
          id: "localConversation.mcpToolActivity.github.list_recent_issues.completed",
          defaultMessage: "Listed recent issues",
        },
        list_repositories_active: {
          id: "localConversation.mcpToolActivity.github.list_repositories.active",
          defaultMessage: "Listing repositories",
        },
        list_repositories_completed: {
          id: "localConversation.mcpToolActivity.github.list_repositories.completed",
          defaultMessage: "Listed repositories",
        },
        list_user_org_memberships_active: {
          id: "localConversation.mcpToolActivity.github.list_user_org_memberships.active",
          defaultMessage: "Listing organization memberships",
        },
        list_user_org_memberships_completed: {
          id: "localConversation.mcpToolActivity.github.list_user_org_memberships.completed",
          defaultMessage: "Listed organization memberships",
        },
        list_user_orgs_active: {
          id: "localConversation.mcpToolActivity.github.list_user_orgs.active",
          defaultMessage: "Listing organizations",
        },
        list_user_orgs_completed: {
          id: "localConversation.mcpToolActivity.github.list_user_orgs.completed",
          defaultMessage: "Listed organizations",
        },
        mark_pull_request_ready_for_review_active: {
          id: "localConversation.mcpToolActivity.github.mark_pull_request_ready_for_review.active",
          defaultMessage: "Marking pull request ready for review",
        },
        mark_pull_request_ready_for_review_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.mark_pull_request_ready_for_review.activeWithContext",
          defaultMessage:
            "Marking pull request ready for review {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        mark_pull_request_ready_for_review_completed: {
          id: "localConversation.mcpToolActivity.github.mark_pull_request_ready_for_review.completed",
          defaultMessage: "Marked pull request ready for review",
        },
        mark_pull_request_ready_for_review_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.mark_pull_request_ready_for_review.completedWithContext",
          defaultMessage:
            "Marked pull request ready for review {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        merge_pull_request_active: {
          id: "localConversation.mcpToolActivity.github.merge_pull_request.active",
          defaultMessage: "Merging pull request",
        },
        merge_pull_request_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.merge_pull_request.activeWithContext",
          defaultMessage:
            "Merging pull request {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        merge_pull_request_completed: {
          id: "localConversation.mcpToolActivity.github.merge_pull_request.completed",
          defaultMessage: "Merged pull request",
        },
        merge_pull_request_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.merge_pull_request.completedWithContext",
          defaultMessage:
            "Merged pull request {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        remove_issue_assignees_active: {
          id: "localConversation.mcpToolActivity.github.remove_issue_assignees.active",
          defaultMessage: "Removing issue assignees",
        },
        remove_issue_assignees_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.remove_issue_assignees.activeWithContext",
          defaultMessage:
            "Removing issue assignees {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        remove_issue_assignees_completed: {
          id: "localConversation.mcpToolActivity.github.remove_issue_assignees.completed",
          defaultMessage: "Removed issue assignees",
        },
        remove_issue_assignees_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.remove_issue_assignees.completedWithContext",
          defaultMessage:
            "Removed issue assignees {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        remove_issue_label_active: {
          id: "localConversation.mcpToolActivity.github.remove_issue_label.active",
          defaultMessage: "Removing issue label",
        },
        remove_issue_label_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.remove_issue_label.activeWithContext",
          defaultMessage:
            "Removing issue label {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        remove_issue_label_completed: {
          id: "localConversation.mcpToolActivity.github.remove_issue_label.completed",
          defaultMessage: "Removed issue label",
        },
        remove_issue_label_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.remove_issue_label.completedWithContext",
          defaultMessage:
            "Removed issue label {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        remove_reaction_from_issue_comment_active: {
          id: "localConversation.mcpToolActivity.github.remove_reaction_from_issue_comment.active",
          defaultMessage: "Removing reaction from comment",
        },
        remove_reaction_from_issue_comment_completed: {
          id: "localConversation.mcpToolActivity.github.remove_reaction_from_issue_comment.completed",
          defaultMessage: "Removed reaction from comment",
        },
        remove_reaction_from_pr_active: {
          id: "localConversation.mcpToolActivity.github.remove_reaction_from_pr.active",
          defaultMessage: "Removing reaction from pull request",
        },
        remove_reaction_from_pr_completed: {
          id: "localConversation.mcpToolActivity.github.remove_reaction_from_pr.completed",
          defaultMessage: "Removed reaction from pull request",
        },
        remove_reaction_from_pr_review_comment_active: {
          id: "localConversation.mcpToolActivity.github.remove_reaction_from_pr_review_comment.active",
          defaultMessage: "Removing reaction from review comment",
        },
        remove_reaction_from_pr_review_comment_completed: {
          id: "localConversation.mcpToolActivity.github.remove_reaction_from_pr_review_comment.completed",
          defaultMessage: "Removed reaction from review comment",
        },
        reply_to_review_comment_active: {
          id: "localConversation.mcpToolActivity.github.reply_to_review_comment.active",
          defaultMessage: "Replying to review comment",
        },
        reply_to_review_comment_completed: {
          id: "localConversation.mcpToolActivity.github.reply_to_review_comment.completed",
          defaultMessage: "Replied to review comment",
        },
        request_pull_request_reviewers_active: {
          id: "localConversation.mcpToolActivity.github.request_pull_request_reviewers.active",
          defaultMessage: "Requesting pull request reviewers",
        },
        request_pull_request_reviewers_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.request_pull_request_reviewers.activeWithContext",
          defaultMessage:
            "Requesting pull request reviewers {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        request_pull_request_reviewers_completed: {
          id: "localConversation.mcpToolActivity.github.request_pull_request_reviewers.completed",
          defaultMessage: "Requested pull request reviewers",
        },
        request_pull_request_reviewers_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.request_pull_request_reviewers.completedWithContext",
          defaultMessage:
            "Requested pull request reviewers {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        rerun_failed_workflow_run_jobs_active: {
          id: "localConversation.mcpToolActivity.github.rerun_failed_workflow_run_jobs.active",
          defaultMessage: "Rerunning failed workflow jobs",
        },
        rerun_failed_workflow_run_jobs_completed: {
          id: "localConversation.mcpToolActivity.github.rerun_failed_workflow_run_jobs.completed",
          defaultMessage: "Reran failed workflow jobs",
        },
        rerun_workflow_job_active: {
          id: "localConversation.mcpToolActivity.github.rerun_workflow_job.active",
          defaultMessage: "Rerunning workflow job",
        },
        rerun_workflow_job_completed: {
          id: "localConversation.mcpToolActivity.github.rerun_workflow_job.completed",
          defaultMessage: "Reran workflow job",
        },
        resolve_review_thread_active: {
          id: "localConversation.mcpToolActivity.github.resolve_review_thread.active",
          defaultMessage: "Resolving review thread",
        },
        resolve_review_thread_completed: {
          id: "localConversation.mcpToolActivity.github.resolve_review_thread.completed",
          defaultMessage: "Resolved review thread",
        },
        search_active: {
          id: "localConversation.mcpToolActivity.github.search.active",
          defaultMessage: "Searching code",
        },
        search_activeWithQuery: {
          id: "localConversation.mcpToolActivity.github.search.activeWithQuery",
          defaultMessage: 'Searching code "{query}"',
        },
        search_completed: {
          id: "localConversation.mcpToolActivity.github.search.completed",
          defaultMessage: "Searched code",
        },
        search_completedWithQuery: {
          id: "localConversation.mcpToolActivity.github.search.completedWithQuery",
          defaultMessage: 'Searched code "{query}"',
        },
        search_branches_active: {
          id: "localConversation.mcpToolActivity.github.search_branches.active",
          defaultMessage: "Searching branches",
        },
        search_branches_activeWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_branches.activeWithQuery",
          defaultMessage: 'Searching branches "{query}"',
        },
        search_branches_completed: {
          id: "localConversation.mcpToolActivity.github.search_branches.completed",
          defaultMessage: "Searched branches",
        },
        search_branches_completedWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_branches.completedWithQuery",
          defaultMessage: 'Searched branches "{query}"',
        },
        search_commits_active: {
          id: "localConversation.mcpToolActivity.github.search_commits.active",
          defaultMessage: "Searching commits",
        },
        search_commits_activeWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_commits.activeWithQuery",
          defaultMessage: 'Searching commits "{query}"',
        },
        search_commits_completed: {
          id: "localConversation.mcpToolActivity.github.search_commits.completed",
          defaultMessage: "Searched commits",
        },
        search_commits_completedWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_commits.completedWithQuery",
          defaultMessage: 'Searched commits "{query}"',
        },
        search_issues_active: {
          id: "localConversation.mcpToolActivity.github.search_issues.active",
          defaultMessage: "Searching issues",
        },
        search_issues_activeWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_issues.activeWithQuery",
          defaultMessage: 'Searching issues "{query}"',
        },
        search_issues_completed: {
          id: "localConversation.mcpToolActivity.github.search_issues.completed",
          defaultMessage: "Searched issues",
        },
        search_issues_completedWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_issues.completedWithQuery",
          defaultMessage: 'Searched issues "{query}"',
        },
        search_prs_active: {
          id: "localConversation.mcpToolActivity.github.search_prs.active",
          defaultMessage: "Searching pull requests",
        },
        search_prs_activeWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_prs.activeWithQuery",
          defaultMessage: 'Searching pull requests "{query}"',
        },
        search_prs_completed: {
          id: "localConversation.mcpToolActivity.github.search_prs.completed",
          defaultMessage: "Searched pull requests",
        },
        search_prs_completedWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_prs.completedWithQuery",
          defaultMessage: 'Searched pull requests "{query}"',
        },
        search_repositories_active: {
          id: "localConversation.mcpToolActivity.github.search_repositories.active",
          defaultMessage: "Searching repositories",
        },
        search_repositories_activeWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_repositories.activeWithQuery",
          defaultMessage: 'Searching repositories "{query}"',
        },
        search_repositories_completed: {
          id: "localConversation.mcpToolActivity.github.search_repositories.completed",
          defaultMessage: "Searched repositories",
        },
        search_repositories_completedWithQuery: {
          id: "localConversation.mcpToolActivity.github.search_repositories.completedWithQuery",
          defaultMessage: 'Searched repositories "{query}"',
        },
        update_file_active: {
          id: "localConversation.mcpToolActivity.github.update_file.active",
          defaultMessage: "Updating file",
        },
        update_file_completed: {
          id: "localConversation.mcpToolActivity.github.update_file.completed",
          defaultMessage: "Updated file",
        },
        update_issue_active: {
          id: "localConversation.mcpToolActivity.github.update_issue.active",
          defaultMessage: "Updating issue",
        },
        update_issue_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.update_issue.activeWithContext",
          defaultMessage:
            "Updating issue {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        update_issue_completed: {
          id: "localConversation.mcpToolActivity.github.update_issue.completed",
          defaultMessage: "Updated issue",
        },
        update_issue_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.update_issue.completedWithContext",
          defaultMessage:
            "Updated issue {contextType, select, repositoryIssue {on {repository}#{number}} issue {on issue #{number}} other {}}",
        },
        update_issue_comment_active: {
          id: "localConversation.mcpToolActivity.github.update_issue_comment.active",
          defaultMessage: "Updating comment",
        },
        update_issue_comment_completed: {
          id: "localConversation.mcpToolActivity.github.update_issue_comment.completed",
          defaultMessage: "Updated comment",
        },
        update_pull_request_active: {
          id: "localConversation.mcpToolActivity.github.update_pull_request.active",
          defaultMessage: "Updating pull request",
        },
        update_pull_request_activeWithContext: {
          id: "localConversation.mcpToolActivity.github.update_pull_request.activeWithContext",
          defaultMessage:
            "Updating pull request {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        update_pull_request_completed: {
          id: "localConversation.mcpToolActivity.github.update_pull_request.completed",
          defaultMessage: "Updated pull request",
        },
        update_pull_request_completedWithContext: {
          id: "localConversation.mcpToolActivity.github.update_pull_request.completedWithContext",
          defaultMessage:
            "Updated pull request {contextType, select, repositoryPullRequest {on {repository}#{number}} pullRequest {on PR #{number}} other {}}",
        },
        update_ref_active: {
          id: "localConversation.mcpToolActivity.github.update_ref.active",
          defaultMessage: "Updating branch",
        },
        update_ref_activeWithRepository: {
          id: "localConversation.mcpToolActivity.github.update_ref.activeWithRepository",
          defaultMessage: "Updating branch in {repository}",
        },
        update_ref_completed: {
          id: "localConversation.mcpToolActivity.github.update_ref.completed",
          defaultMessage: "Updated branch",
        },
        update_ref_completedWithRepository: {
          id: "localConversation.mcpToolActivity.github.update_ref.completedWithRepository",
          defaultMessage: "Updated branch in {repository}",
        },
        update_review_comment_active: {
          id: "localConversation.mcpToolActivity.github.update_review_comment.active",
          defaultMessage: "Updating review comment",
        },
        update_review_comment_completed: {
          id: "localConversation.mcpToolActivity.github.update_review_comment.completed",
          defaultMessage: "Updated review comment",
        },
      }),
      Z = (0, h.YK)({
        add_comment_to_issue: {
          id: "localConversation.mcpToolApproval.github.add_comment_to_issue.context",
          defaultMessage:
            'Allow GitHub to add{hasComment, select, yes { comment "{comment}"} other { a comment}} to{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}?',
        },
        add_issue_assignees: {
          id: "localConversation.mcpToolApproval.github.add_issue_assignees.context",
          defaultMessage:
            "Allow GitHub to add{hasAssignees, select, yes { {assignees}} other { assignees}} to{hasIssueNumber, select, yes { issue or pull request #{issueNumber}} other { an issue or pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        add_issue_labels: {
          id: "localConversation.mcpToolApproval.github.add_issue_labels.context",
          defaultMessage:
            "Allow GitHub to add{hasLabels, select, yes { labels {labels}} other { labels}} to{hasIssueNumber, select, yes { issue or pull request #{issueNumber}} other { an issue or pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        add_reaction_to_issue_comment: {
          id: "localConversation.mcpToolApproval.github.add_reaction_to_issue_comment.context",
          defaultMessage:
            "Allow GitHub to add{hasReaction, select, yes { the {reaction} reaction} other { a reaction}} to an issue comment{hasRepository, select, yes { in {repository}} other {}}?",
        },
        add_reaction_to_pr: {
          id: "localConversation.mcpToolApproval.github.add_reaction_to_pr.context",
          defaultMessage:
            "Allow GitHub to add{hasReaction, select, yes { the {reaction} reaction} other { a reaction}} to{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        add_reaction_to_pr_review_comment: {
          id: "localConversation.mcpToolApproval.github.add_reaction_to_pr_review_comment.context",
          defaultMessage:
            "Allow GitHub to add{hasReaction, select, yes { the {reaction} reaction} other { a reaction}} to a pull request review comment{hasRepository, select, yes { in {repository}} other {}}?",
        },
        add_review_to_pr: {
          id: "localConversation.mcpToolApproval.github.add_review_to_pr.context",
          defaultMessage:
            '{reviewAction, select, approve {Allow GitHub to approve} requestChanges {Allow GitHub to request changes on} comment {Allow GitHub to comment on} other {Allow GitHub to submit a review on}}{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}{hasReview, select, yes { with review "{review}"} other {}}?',
        },
        convert_pull_request_to_draft: {
          id: "localConversation.mcpToolApproval.github.convert_pull_request_to_draft.context",
          defaultMessage:
            "Allow GitHub to convert{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}} to a draft?",
        },
        create_blob: {
          id: "localConversation.mcpToolApproval.github.create_blob.context",
          defaultMessage: "Allow GitHub to create a blob{hasRepository, select, yes { in {repository}} other {}}?",
        },
        create_branch: {
          id: "localConversation.mcpToolApproval.github.create_branch.context",
          defaultMessage:
            'Allow GitHub to create{hasBranchName, select, yes { branch "{branchName}"} other { a branch}}{hasRepository, select, yes { in {repository}} other {}}{hasBaseRef, select, yes { from "{baseRef}"} other {}}?',
        },
        create_commit: {
          id: "localConversation.mcpToolApproval.github.create_commit.context",
          defaultMessage:
            'Allow GitHub to create a commit{hasRepository, select, yes { in {repository}} other {}}{hasMessage, select, yes { with message "{message}"} other {}}?',
        },
        create_file: {
          id: "localConversation.mcpToolApproval.github.create_file.context",
          defaultMessage:
            'Allow GitHub to create{hasPath, select, yes { file "{path}"} other { a file}}{hasRepository, select, yes { in {repository}} other {}}{hasBranch, select, yes { on branch "{branch}"} other {}}{hasMessage, select, yes { with commit message "{message}"} other {}}?',
        },
        create_issue: {
          id: "localConversation.mcpToolApproval.github.create_issue.context_v3",
          defaultMessage:
            'Allow GitHub to create{hasTitle, select, yes { issue "{title}"} other { an issue}}{hasRepository, select, yes { in {repository}} other {}}{bodyChange, select, set { with body "{body}"} clear { with an empty body} other {}}{hasMilestone, select, yes {, assigned to milestone #{milestone}} other {}}?',
        },
        create_pull_request: {
          id: "localConversation.mcpToolApproval.github.create_pull_request.context_v3",
          defaultMessage:
            'Allow GitHub to create{draft, select, yes { a draft pull request} other { a pull request}}{hasTitle, select, yes { titled "{title}"} other {}}{hasSourceIssueNumber, select, yes { from issue #{sourceIssueNumber}} other {}}{hasRepository, select, yes { in {repository}} other {}}{pullRequestSourceContext, select, repositoryAndBranch { from {headRepository} branch "{headBranch}"} repository { from {headRepository}} branch { from branch "{headBranch}"} other {}}{hasBaseBranch, select, yes { into "{baseBranch}"} other {}}?',
        },
        create_tree: {
          id: "localConversation.mcpToolApproval.github.create_tree.context",
          defaultMessage: "Allow GitHub to create a Git tree{hasRepository, select, yes { in {repository}} other {}}?",
        },
        delete_file: {
          id: "localConversation.mcpToolApproval.github.delete_file.context",
          defaultMessage:
            'Allow GitHub to delete{hasPath, select, yes { file "{path}"} other { a file}}{hasRepository, select, yes { in {repository}} other {}}{hasBranch, select, yes { on branch "{branch}"} other {}}{hasMessage, select, yes { with commit message "{message}"} other {}}?',
        },
        dismiss_pull_request_review: {
          id: "localConversation.mcpToolApproval.github.dismiss_pull_request_review.context",
          defaultMessage:
            'Allow GitHub to dismiss a pull request review{hasMessage, select, yes { with explanation "{message}"} other {}}?',
        },
        enable_auto_merge: {
          id: "localConversation.mcpToolApproval.github.enable_auto_merge.context",
          defaultMessage:
            "Allow GitHub to enable auto-merge for{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        label_pr: {
          id: "localConversation.mcpToolApproval.github.label_pr.context",
          defaultMessage:
            'Allow GitHub to add{hasLabel, select, yes { label "{label}"} other { a label}} to{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}?',
        },
        lock_issue_conversation: {
          id: "localConversation.mcpToolApproval.github.lock_issue_conversation.context_v2",
          defaultMessage:
            "Allow GitHub to lock{hasIssueNumber, select, yes { issue or pull request #{issueNumber}} other { an issue or pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        mark_pull_request_ready_for_review: {
          id: "localConversation.mcpToolApproval.github.mark_pull_request_ready_for_review.context",
          defaultMessage:
            "Allow GitHub to mark{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}} ready for review?",
        },
        merge_pull_request: {
          id: "localConversation.mcpToolApproval.github.merge_pull_request.context_v2",
          defaultMessage:
            "Allow GitHub to merge{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}{hasMergeMethod, select, yes { using {mergeMethod, select, merge {a merge commit} squash {squash} rebase {rebase} other {the selected method}}} other {}}?",
        },
        remove_issue_assignees: {
          id: "localConversation.mcpToolApproval.github.remove_issue_assignees.context",
          defaultMessage:
            "Allow GitHub to remove{hasAssignees, select, yes { {assignees}} other { assignees}} from{hasIssueNumber, select, yes { issue or pull request #{issueNumber}} other { an issue or pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        remove_issue_label: {
          id: "localConversation.mcpToolApproval.github.remove_issue_label.context",
          defaultMessage:
            'Allow GitHub to remove{hasLabel, select, yes { label "{label}"} other { a label}} from{hasIssueNumber, select, yes { issue or pull request #{issueNumber}} other { an issue or pull request}}{hasRepository, select, yes { in {repository}} other {}}?',
        },
        remove_pull_request_reviewers: {
          id: "localConversation.mcpToolApproval.github.remove_pull_request_reviewers.context",
          defaultMessage:
            "Allow GitHub to remove{reviewerContext, select, people { {reviewers}} teams { teams {teamReviewers}} peopleAndTeams { {reviewers} and teams {teamReviewers}} other { requested reviewers}} from{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        remove_reaction_from_issue_comment: {
          id: "localConversation.mcpToolApproval.github.remove_reaction_from_issue_comment.context",
          defaultMessage:
            "Allow GitHub to remove a reaction from an issue comment{hasRepository, select, yes { in {repository}} other {}}?",
        },
        remove_reaction_from_pr: {
          id: "localConversation.mcpToolApproval.github.remove_reaction_from_pr.context",
          defaultMessage:
            "Allow GitHub to remove a reaction from{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        remove_reaction_from_pr_review_comment: {
          id: "localConversation.mcpToolApproval.github.remove_reaction_from_pr_review_comment.context",
          defaultMessage:
            "Allow GitHub to remove a reaction from a pull request review comment{hasRepository, select, yes { in {repository}} other {}}?",
        },
        reply_to_review_comment: {
          id: "localConversation.mcpToolApproval.github.reply_to_review_comment.context",
          defaultMessage:
            'Allow GitHub to reply{hasComment, select, yes { "{comment}"} other {}} to a review comment on{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}?',
        },
        request_pull_request_reviewers: {
          id: "localConversation.mcpToolApproval.github.request_pull_request_reviewers.context",
          defaultMessage:
            "Allow GitHub to request{reviewerContext, select, people { reviews from {reviewers}} teams { reviews from teams {teamReviewers}} peopleAndTeams { reviews from {reviewers} and teams {teamReviewers}} other { reviews}} on{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        rerun_failed_workflow_run_jobs: {
          id: "localConversation.mcpToolApproval.github.rerun_failed_workflow_run_jobs.context",
          defaultMessage:
            "Allow GitHub to rerun the failed jobs in a workflow run{hasRepository, select, yes { in {repository}} other {}}?",
        },
        rerun_workflow_job: {
          id: "localConversation.mcpToolApproval.github.rerun_workflow_job.context",
          defaultMessage:
            "Allow GitHub to rerun a workflow job{hasRepository, select, yes { in {repository}} other {}}?",
        },
        resolve_review_thread: {
          id: "localConversation.mcpToolApproval.github.resolve_review_thread.fallback",
          defaultMessage: "Allow GitHub to resolve a pull request review thread?",
        },
        unlock_issue_conversation: {
          id: "localConversation.mcpToolApproval.github.unlock_issue_conversation.context",
          defaultMessage:
            "Allow GitHub to unlock{hasIssueNumber, select, yes { issue or pull request #{issueNumber}} other { an issue or pull request}}{hasRepository, select, yes { in {repository}} other {}}?",
        },
        unresolve_review_thread: {
          id: "localConversation.mcpToolApproval.github.unresolve_review_thread.fallback",
          defaultMessage: "Allow GitHub to mark a pull request review thread unresolved?",
        },
        update_file: {
          id: "localConversation.mcpToolApproval.github.update_file.context",
          defaultMessage:
            'Allow GitHub to update{hasPath, select, yes { file "{path}"} other { a file}}{hasRepository, select, yes { in {repository}} other {}}{hasBranch, select, yes { on branch "{branch}"} other {}}{hasMessage, select, yes { with commit message "{message}"} other {}}?',
        },
        update_issue: {
          id: "localConversation.mcpToolApproval.github.update_issue.context_v3",
          defaultMessage:
            'Allow GitHub to update{hasIssueNumber, select, yes { issue #{issueNumber}} other { an issue}}{hasRepository, select, yes { in {repository}} other {}}{hasTitle, select, yes {, changing its title to "{title}"} other {}}{bodyChange, select, set {, replacing its body with "{body}"} clear {, clearing its body} other {}}{hasState, select, yes {, setting its state to {state, select, open {open} closed {closed} other {a new value}}} other {}}{hasMilestone, select, yes {, setting its milestone to #{milestone}} other {}}?',
        },
        update_issue_comment: {
          id: "localConversation.mcpToolApproval.github.update_issue_comment.context",
          defaultMessage:
            'Allow GitHub to update an issue comment{hasRepository, select, yes { in {repository}} other {}}{hasComment, select, yes { to "{comment}"} other {}}?',
        },
        update_pull_request: {
          id: "localConversation.mcpToolApproval.github.update_pull_request.context_v2",
          defaultMessage:
            'Allow GitHub to update{hasPullRequestNumber, select, yes { pull request #{pullRequestNumber}} other { a pull request}}{hasRepository, select, yes { in {repository}} other {}}{hasTitle, select, yes {, changing its title to "{title}"} other {}}{bodyChange, select, set {, replacing its description with "{body}"} clear {, clearing its description} other {}}{hasState, select, yes {, setting its state to {state, select, open {open} closed {closed} other {a new value}}} other {}}{hasBaseBranch, select, yes {, retargeting it to branch "{baseBranch}"} other {}}?',
        },
        update_ref: {
          id: "localConversation.mcpToolApproval.github.update_ref.context",
          defaultMessage:
            'Allow GitHub to {force, select, yes {force-update} other {update}}{hasBranchName, select, yes { branch "{branchName}"} other { a branch}}{hasRepository, select, yes { in {repository}} other {}}?',
        },
        update_review_comment: {
          id: "localConversation.mcpToolApproval.github.update_review_comment.context",
          defaultMessage:
            'Allow GitHub to update a pull request review comment{hasRepository, select, yes { in {repository}} other {}}{hasComment, select, yes { to "{comment}"} other {}}?',
        },
      }),
      X = ["emails", "messages", "message_ids", "email_ids", "results", "items"],
      ee = f
        .YOg(f.YjP().trim().min(1).max(200))
        .optional()
        .catch(void 0),
      et = f
        .Ikc({
          add_label_names: ee,
          add_labels: ee,
          archive: f
            .zMY()
            .optional()
            .catch(void 0),
          attachment_files: f
            .YOg(f.KCZ([f.YjP(), f.Ikc({}).strip()]))
            .optional()
            .catch(void 0),
          attachment_id: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          bcc: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          body: f
            .YjP()
            .trim()
            .min(1)
            .max(5e4)
            .optional()
            .catch(void 0),
          cc: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          draft_id: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          filename: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          id: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          id_type: f
            .k5n(["message", "thread"])
            .optional()
            .catch(void 0),
          label_list_visibility: f
            .k5n(["labelShow", "labelShowIfUnread", "labelHide"])
            .optional()
            .catch(void 0),
          label_name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          label_ids: ee,
          label_names: ee,
          max_messages: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          max_results: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          message_ids: ee,
          message_list_visibility: f
            .k5n(["show", "hide"])
            .optional()
            .catch(void 0),
          name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          note: f
            .YjP()
            .trim()
            .min(1)
            .max(1e3)
            .optional()
            .catch(void 0),
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          remove_label_names: ee,
          remove_labels: ee,
          subject: f
            .YjP()
            .trim()
            .min(1)
            .max(300)
            .optional()
            .catch(void 0),
          to: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
        })
        .strip(),
      ea = {
        apply_labels_to_emails: (0, W.lu)({
          getMessages: () => (0, W.vP)(er, "apply_labels_to_emails", "WithContext"),
          getValue: ({ add_label_names: e, remove_label_names: t }) => (e?.length ? e : t)?.join(", "),
          maxPreviewLength: 40,
          valueName: "target",
          approval: function (e) {
            let t = el(e.add_label_names?.join(", ")),
              a = el(e.remove_label_names?.join(", ")),
              o = e.message_ids?.length ?? 0
            return null == t && null == a && 0 === o
              ? { descriptor: er.apply_labels_to_emails_approval }
              : {
                  descriptor: er.apply_labels_to_emails_approvalWithContext,
                  values: { ...(0, W.el)({ addedLabels: t, removedLabels: a }), itemCount: o },
                }
          },
        }),
        archive_emails: (0, W.Jw)(
          () => ({ active: er.archive_emails_active, completed: er.archive_emails_completed }),
          (e) =>
            ec({
              fallback: er.archive_emails_approval,
              toolArguments: e,
              withCount: er.archive_emails_approvalWithCount,
            }),
        ),
        batch_modify_email: (0, W.lu)({
          getMessages: () => (0, W.vP)(er, "batch_modify_email", "WithContext"),
          getValue: ({ add_labels: e, remove_labels: t }) => (e?.length ? e : t)?.join(", "),
          maxPreviewLength: 40,
          valueName: "target",
          approval: (e) =>
            ec({
              fallback: er.batch_modify_email_approval,
              toolArguments: e,
              withCount: er.batch_modify_email_approvalWithCount,
            }),
        }),
        batch_read_email: (0, W.Jw)(() => ({ active: er.read_email_active, completed: er.read_email_completed })),
        bulk_label_matching_emails: (0, W.Jw)(
          () => ({ active: er.bulk_label_matching_emails_active, completed: er.bulk_label_matching_emails_completed }),
          function (e) {
            let t = el(e.query),
              a = el(e.label_name)
            return null == t && null == a
              ? { descriptor: er.bulk_label_matching_emails_approval }
              : {
                  descriptor: er.bulk_label_matching_emails_approvalWithContext,
                  values: { ...(0, W.el)({ labelName: a, query: t }), shouldArchive: !0 === e.archive ? "yes" : "no" },
                }
          },
        ),
        create_draft: en({
          approval: (e) =>
            es({
              fallback: er.create_draft_approval,
              toolArguments: e,
              withContext: er.create_draft_approvalWithContext,
            }),
          getItemName: ({ subject: e }) => e,
          getMessages: () => ({
            withoutContext: { active: er.create_draft_active, completed: er.create_draft_completed },
            withContext: { active: er.create_draft_activeWithContext, completed: er.create_draft_completedWithContext },
            withRecipient: {
              active: er.create_draft_activeWithRecipient,
              completed: er.create_draft_completedWithRecipient,
            },
          }),
        }),
        create_label: (0, W.PM)({
          getItemName: ({ name: e }) => e,
          getMessages: () => (0, W.vP)(er, "create_label", "WithContext"),
          maxPreviewLength: 40,
          approval: function (e) {
            let t = el(e.name)
            return null == t
              ? { descriptor: er.create_label_approval }
              : {
                  descriptor: er.create_label_approvalWithContext,
                  values: {
                    itemName: t,
                    labelVisibility: e.label_list_visibility ?? "labelShow",
                    messageVisibility: e.message_list_visibility ?? "show",
                  },
                }
          },
        }),
        delete_emails: (0, W.Jw)(
          () => ({ active: er.delete_emails_active, completed: er.delete_emails_completed }),
          (e) =>
            ec({
              fallback: er.delete_emails_approval,
              toolArguments: e,
              withCount: er.delete_emails_approvalWithCount,
            }),
        ),
        forward_emails: en({
          approval: function (e) {
            let t = el(e.to),
              a = el(e.cc),
              o = el(e.bcc),
              i = el(e.note),
              l = e.message_ids?.length ?? 0
            return null == t && null == a && null == o && null == i && 0 === l
              ? { descriptor: er.forward_emails_approval }
              : {
                  descriptor: er.forward_emails_approvalWithContext,
                  values: { ...(0, W.el)({ bcc: o, cc: a, note: i, to: t }), itemCount: l },
                }
          },
          getItemName: ({ note: e }) => e,
          getMessages: () => ({
            withoutContext: { active: er.forward_emails_active, completed: er.forward_emails_completed },
            withContext: {
              active: er.forward_emails_activeWithContext,
              completed: er.forward_emails_completedWithContext,
            },
            withRecipient: {
              active: er.forward_emails_activeWithRecipient,
              completed: er.forward_emails_completedWithRecipient,
            },
          }),
          preferRecipient: !0,
        }),
        list_labels: (0, W.lu)({
          getMessages: () => (0, W.vP)(er, "list_labels", "WithContext"),
          getValue: ({ label_names: e }) => e?.join(", "),
          maxPreviewLength: 40,
          valueName: "target",
        }),
        read_attachment: (0, W.PM)({
          getItemName: ({ filename: e }) => e,
          getMessages: () => (0, W.vP)(er, "read_attachment", "WithContext"),
          maxPreviewLength: 40,
        }),
        read_email_thread: (0, W.v9)({
          getMessages: () => ({
            completedCount: er.read_email_thread_completedCount,
            withoutContext: { active: er.read_email_thread_active, completed: er.read_email_thread_completed },
            withContext: {
              active: er.read_email_thread_activeWithContext,
              completed: er.read_email_thread_completedWithContext,
            },
          }),
          preferredKeys: ["messages", "emails"],
        }),
        search_email_ids: (0, W.Ep)({
          getMessages: () => ({
            completedCount: er.search_emails_completedCount,
            withoutContext: { active: er.search_emails_active, completed: er.search_emails_completed },
            withContext: {
              active: er.search_emails_activeWithContext,
              completed: er.search_emails_completedWithContext,
            },
          }),
          getQuery: ({ query: e }) => e,
          maxPreviewLength: 40,
          preferredKeys: X,
          shouldIncludeResultCount: ({ max_results: e }) => null != e,
        }),
        search_emails: (0, W.Ep)({
          getMessages: () => ({
            completedCount: er.search_emails_completedCount,
            withoutContext: { active: er.search_emails_active, completed: er.search_emails_completed },
            withContext: {
              active: er.search_emails_activeWithContext,
              completed: er.search_emails_completedWithContext,
            },
          }),
          getQuery: ({ query: e }) => e,
          maxPreviewLength: 40,
          preferredKeys: X,
          shouldIncludeResultCount: ({ max_results: e }) => null != e,
        }),
        send_draft: (0, W.Jw)(
          () => ({ active: er.send_draft_active, completed: er.send_draft_completed }),
          () => ({ descriptor: er.send_draft_approval }),
        ),
        send_email: en({
          approval: (e) =>
            es({ fallback: er.send_email_approval, toolArguments: e, withContext: er.send_email_approvalWithContext }),
          getItemName: ({ subject: e }) => e,
          getMessages: () => ({
            withoutContext: { active: er.send_email_active, completed: er.send_email_completed },
            withContext: { active: er.send_email_activeWithContext, completed: er.send_email_completedWithContext },
            withRecipient: {
              active: er.send_email_activeWithRecipient,
              completed: er.send_email_completedWithRecipient,
            },
            withItemNameAndRecipient: {
              active: er.send_email_activeWithItemNameAndRecipient,
              completed: er.send_email_completedWithItemNameAndRecipient,
            },
          }),
        }),
        update_draft: en({
          approval: (e) =>
            es({
              fallback: er.update_draft_approval,
              toolArguments: e,
              withContext: er.update_draft_approvalWithContext,
            }),
          getItemName: ({ subject: e }) => e,
          getMessages: () => ({
            withoutContext: { active: er.update_draft_active, completed: er.update_draft_completed },
            withContext: { active: er.update_draft_activeWithContext, completed: er.update_draft_completedWithContext },
            withRecipient: {
              active: er.update_draft_activeWithRecipient,
              completed: er.update_draft_completedWithRecipient,
            },
          }),
        }),
      },
      eo = (0, W.Ys)({ appRegistryKey: "gmail", getMessages: () => er, toolArgumentsSchema: et, tools: ea }),
      ei = (0, W.mg)({ toolArgumentsSchema: et, tools: ea })
    function el(e) {
      return (0, W.kF)({ maxLength: 120, value: e })
    }
    function es({ fallback: e, toolArguments: t, withContext: a }) {
      let o = el(t.subject),
        i = el(t.to),
        l = el(t.cc),
        s = el(t.bcc),
        c = el(t.body),
        n = t.attachment_files?.length ?? 0
      return null == o && null == i && null == l && null == s && null == c && 0 === n
        ? { descriptor: e }
        : { descriptor: a, values: { ...(0, W.el)({ bcc: s, body: c, cc: l, subject: o, to: i }), attachmentCount: n } }
    }
    function ec({ fallback: e, toolArguments: t, withCount: a }) {
      let o = t.message_ids?.length
      return null == o || 0 === o ? { descriptor: e } : { descriptor: a, values: { itemCount: o } }
    }
    function en({ approval: e, getItemName: t, getMessages: a, preferRecipient: o = !1 }) {
      let i = (e, i) => {
        let l = a()
        if (null == e.toolArguments) return e.intl.formatMessage(l.withoutContext[i])
        let s = (0, W.kF)({ maxLength: 40, value: t(e.toolArguments) }),
          c = (0, W.kF)({ maxLength: 40, value: e.toolArguments.to?.split(",").find((e) => e.trim().length > 0) })
        return null != s && null != c && null != l.withItemNameAndRecipient
          ? e.intl.formatMessage(l.withItemNameAndRecipient[i], { itemName: s, recipientName: c })
          : null != c && (o || null == s)
            ? e.intl.formatMessage(l.withRecipient[i], { recipientName: c })
            : null != s
              ? e.intl.formatMessage(l.withContext[i], { itemName: s })
              : e.intl.formatMessage(l.withoutContext[i])
      }
      return { active: (e) => i(e, "active"), completed: (e) => i(e, "completed"), approval: e }
    }
    let er = (0, h.YK)({
        apply_labels_to_emails_approval: {
          id: "localConversation.mcpToolApproval.gmail.apply_labels_to_emails.fallback",
          defaultMessage: "Allow Gmail to apply labels to emails?",
        },
        apply_labels_to_emails_approvalWithContext: {
          id: "localConversation.mcpToolApproval.gmail.apply_labels_to_emails.target",
          defaultMessage:
            'Allow Gmail to apply labels to {itemCount, plural, =0 {emails} one {# email} other {# emails}}{hasAddedLabels, select, yes {, adding "{addedLabels}"} other {}}{hasRemovedLabels, select, yes {, removing "{removedLabels}"} other {}}?',
        },
        archive_emails_approval: {
          id: "localConversation.mcpToolApproval.gmail.archive_emails.fallback",
          defaultMessage: "Allow Gmail to archive emails?",
        },
        archive_emails_approvalWithCount: {
          id: "localConversation.mcpToolApproval.gmail.archive_emails.count",
          defaultMessage: "Allow Gmail to archive {itemCount, plural, one {# email} other {# emails}}?",
        },
        batch_modify_email_approval: {
          id: "localConversation.mcpToolApproval.gmail.batch_modify_email.fallback",
          defaultMessage: "Allow Gmail to update email labels?",
        },
        batch_modify_email_approvalWithCount: {
          id: "localConversation.mcpToolApproval.gmail.batch_modify_email.count",
          defaultMessage: "Allow Gmail to update labels on {itemCount, plural, one {# email} other {# emails}}?",
        },
        bulk_label_matching_emails_approval: {
          id: "localConversation.mcpToolApproval.gmail.bulk_label_matching_emails.fallback",
          defaultMessage: "Allow Gmail to label matching emails?",
        },
        bulk_label_matching_emails_approvalWithContext: {
          id: "localConversation.mcpToolApproval.gmail.bulk_label_matching_emails.context",
          defaultMessage:
            'Allow Gmail to label emails{hasQuery, select, yes { matching "{query}"} other {}}{hasLabelName, select, yes { as "{labelName}"} other {}}{shouldArchive, select, yes { and archive them} other {}}?',
        },
        create_draft_approval: {
          id: "localConversation.mcpToolApproval.gmail.create_draft.fallback",
          defaultMessage: "Allow Gmail to create a draft?",
        },
        create_draft_approvalWithContext: {
          id: "localConversation.mcpToolApproval.gmail.create_draft.itemName",
          defaultMessage:
            'Allow Gmail to create {hasSubject, select, yes {draft "{subject}"} other {a draft}}{hasTo, select, yes { to {to}} other {}}{hasCc, select, yes {, cc {cc}} other {}}{hasBcc, select, yes {, bcc {bcc}} other {}}{hasBody, select, yes { with message "{body}"} other {}}{attachmentCount, plural, =0 {} one { with # attachment} other { with # attachments}}?',
        },
        create_label_approval: {
          id: "localConversation.mcpToolApproval.gmail.create_label.fallback",
          defaultMessage: "Allow Gmail to create a label?",
        },
        create_label_approvalWithContext: {
          id: "localConversation.mcpToolApproval.gmail.create_label.itemName",
          defaultMessage:
            'Allow Gmail to create label "{itemName}"{messageVisibility, select, hide { and hide its emails} other {}}{labelVisibility, select, labelHide { and hide the label} labelShowIfUnread { and show the label only when unread} other {}}?',
        },
        delete_emails_approval: {
          id: "localConversation.mcpToolApproval.gmail.delete_emails.fallback",
          defaultMessage: "Allow Gmail to delete emails?",
        },
        delete_emails_approvalWithCount: {
          id: "localConversation.mcpToolApproval.gmail.delete_emails.count",
          defaultMessage: "Allow Gmail to delete {itemCount, plural, one {# email} other {# emails}}?",
        },
        forward_emails_approval: {
          id: "localConversation.mcpToolApproval.gmail.forward_emails.fallback",
          defaultMessage: "Allow Gmail to forward emails?",
        },
        forward_emails_approvalWithContext: {
          id: "localConversation.mcpToolApproval.gmail.forward_emails.recipient",
          defaultMessage:
            'Allow Gmail to forward {itemCount, plural, =0 {emails} one {# email} other {# emails}}{hasTo, select, yes { to {to}} other {}}{hasCc, select, yes {, cc {cc}} other {}}{hasBcc, select, yes {, bcc {bcc}} other {}}{hasNote, select, yes { with note "{note}"} other {}}?',
        },
        send_draft_approval: {
          id: "localConversation.mcpToolApproval.gmail.send_draft.fallback",
          defaultMessage: "Allow Gmail to send a draft?",
        },
        send_email_approval: {
          id: "localConversation.mcpToolApproval.gmail.send_email.fallback",
          defaultMessage: "Allow Gmail to send an email?",
        },
        send_email_approvalWithContext: {
          id: "localConversation.mcpToolApproval.gmail.send_email.item_and_recipient",
          defaultMessage:
            'Allow Gmail to send {hasSubject, select, yes {email "{subject}"} other {an email}}{hasTo, select, yes { to {to}} other {}}{hasCc, select, yes {, cc {cc}} other {}}{hasBcc, select, yes {, bcc {bcc}} other {}}{hasBody, select, yes { with message "{body}"} other {}}{attachmentCount, plural, =0 {} one { with # attachment} other { with # attachments}}?',
        },
        update_draft_approval: {
          id: "localConversation.mcpToolApproval.gmail.update_draft.fallback",
          defaultMessage: "Allow Gmail to update draft?",
        },
        update_draft_approvalWithContext: {
          id: "localConversation.mcpToolApproval.gmail.update_draft.itemName",
          defaultMessage:
            'Allow Gmail to update {hasSubject, select, yes {draft "{subject}"} other {a draft}}{hasTo, select, yes { to {to}} other {}}{hasCc, select, yes {, cc {cc}} other {}}{hasBcc, select, yes {, bcc {bcc}} other {}}{hasBody, select, yes { with message "{body}"} other {}}{attachmentCount, plural, =0 {} one { with # attachment} other { with # attachments}}?',
        },
        apply_labels_to_emails_active: {
          id: "localConversation.mcpToolActivity.gmail.apply_labels_to_emails.active",
          defaultMessage: "Applying labels to emails",
        },
        apply_labels_to_emails_completed: {
          id: "localConversation.mcpToolActivity.gmail.apply_labels_to_emails.completed",
          defaultMessage: "Applied labels to emails",
        },
        archive_emails_active: {
          id: "localConversation.mcpToolActivity.gmail.archive_emails.active",
          defaultMessage: "Archiving emails",
        },
        archive_emails_completed: {
          id: "localConversation.mcpToolActivity.gmail.archive_emails.completed",
          defaultMessage: "Archived emails",
        },
        batch_modify_email_active: {
          id: "localConversation.mcpToolActivity.gmail.batch_modify_email.active",
          defaultMessage: "Updating email labels",
        },
        batch_modify_email_completed: {
          id: "localConversation.mcpToolActivity.gmail.batch_modify_email.completed",
          defaultMessage: "Updated email labels",
        },
        bulk_label_matching_emails_active: {
          id: "localConversation.mcpToolActivity.gmail.bulk_label_matching_emails.active",
          defaultMessage: "Labeling matching emails",
        },
        bulk_label_matching_emails_completed: {
          id: "localConversation.mcpToolActivity.gmail.bulk_label_matching_emails.completed",
          defaultMessage: "Labeled matching emails",
        },
        create_draft_active: {
          id: "localConversation.mcpToolActivity.gmail.create_draft.active",
          defaultMessage: "Creating draft",
        },
        create_draft_completed: {
          id: "localConversation.mcpToolActivity.gmail.create_draft.completed",
          defaultMessage: "Created draft",
        },
        create_label_active: {
          id: "localConversation.mcpToolActivity.gmail.create_label.active",
          defaultMessage: "Creating label",
        },
        create_label_completed: {
          id: "localConversation.mcpToolActivity.gmail.create_label.completed",
          defaultMessage: "Created label",
        },
        delete_emails_active: {
          id: "localConversation.mcpToolActivity.gmail.delete_emails.active",
          defaultMessage: "Deleting emails",
        },
        delete_emails_completed: {
          id: "localConversation.mcpToolActivity.gmail.delete_emails.completed",
          defaultMessage: "Deleted emails",
        },
        forward_emails_active: {
          id: "localConversation.mcpToolActivity.gmail.forward_emails.active",
          defaultMessage: "Forwarding emails",
        },
        forward_emails_completed: {
          id: "localConversation.mcpToolActivity.gmail.forward_emails.completed",
          defaultMessage: "Forwarded emails",
        },
        send_draft_active: {
          id: "localConversation.mcpToolActivity.gmail.send_draft.active",
          defaultMessage: "Sending draft",
        },
        send_draft_completed: {
          id: "localConversation.mcpToolActivity.gmail.send_draft.completed",
          defaultMessage: "Sent draft",
        },
        send_email_active: {
          id: "localConversation.mcpToolActivity.gmail.send_email.active",
          defaultMessage: "Sending email",
        },
        send_email_completed: {
          id: "localConversation.mcpToolActivity.gmail.send_email.completed",
          defaultMessage: "Sent email",
        },
        update_draft_active: {
          id: "localConversation.mcpToolActivity.gmail.update_draft.active",
          defaultMessage: "Updating draft",
        },
        update_draft_completed: {
          id: "localConversation.mcpToolActivity.gmail.update_draft.completed",
          defaultMessage: "Updated draft",
        },
        get_profile_active: {
          id: "localConversation.mcpToolActivity.gmail.get_profile.active",
          defaultMessage: "Getting profile",
        },
        get_profile_completed: {
          id: "localConversation.mcpToolActivity.gmail.get_profile.completed",
          defaultMessage: "Got profile",
        },
        get_recent_emails_active: {
          id: "localConversation.mcpToolActivity.gmail.get_recent_emails.active",
          defaultMessage: "Getting recent emails",
        },
        get_recent_emails_completed: {
          id: "localConversation.mcpToolActivity.gmail.get_recent_emails.completed",
          defaultMessage: "Got recent emails",
        },
        list_drafts_active: {
          id: "localConversation.mcpToolActivity.gmail.list_drafts.active",
          defaultMessage: "Listing drafts",
        },
        list_drafts_completed: {
          id: "localConversation.mcpToolActivity.gmail.list_drafts.completed",
          defaultMessage: "Listed drafts",
        },
        list_labels_active: {
          id: "localConversation.mcpToolActivity.gmail.list_labels.active",
          defaultMessage: "Listing labels",
        },
        list_labels_completed: {
          id: "localConversation.mcpToolActivity.gmail.list_labels.completed",
          defaultMessage: "Listed labels",
        },
        read_attachment_active: {
          id: "localConversation.mcpToolActivity.gmail.read_attachment.active",
          defaultMessage: "Reading attachment",
        },
        read_attachment_completed: {
          id: "localConversation.mcpToolActivity.gmail.read_attachment.completed",
          defaultMessage: "Read attachment",
        },
        read_email_active: {
          id: "localConversation.mcpToolActivity.gmail.read_email.active",
          defaultMessage: "Reading emails",
        },
        read_email_completed: {
          id: "localConversation.mcpToolActivity.gmail.read_email.completed",
          defaultMessage: "Read emails",
        },
        read_email_thread_active: {
          id: "localConversation.mcpToolActivity.gmail.read_email_thread.active",
          defaultMessage: "Reading email thread",
        },
        read_email_thread_completed: {
          id: "localConversation.mcpToolActivity.gmail.read_email_thread.completed",
          defaultMessage: "Read email thread",
        },
        search_emails_active: {
          id: "localConversation.mcpToolActivity.gmail.search_emails.active",
          defaultMessage: "Searching emails",
        },
        search_emails_completed: {
          id: "localConversation.mcpToolActivity.gmail.search_emails.completed",
          defaultMessage: "Searched emails",
        },
        batch_read_email_threads_active: {
          id: "localConversation.mcpToolActivity.gmail.batch_read_email_threads.active",
          defaultMessage: "Reading email threads",
        },
        batch_read_email_threads_completed: {
          id: "localConversation.mcpToolActivity.gmail.batch_read_email_threads.completed",
          defaultMessage: "Read email threads",
        },
        apply_labels_to_emails_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.apply_labels_to_emails.activeWithContext",
          defaultMessage: 'Applying labels to emails "{target}"',
        },
        apply_labels_to_emails_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.apply_labels_to_emails.completedWithContext",
          defaultMessage: 'Applied labels to emails "{target}"',
        },
        batch_modify_email_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.batch_modify_email.activeWithContext",
          defaultMessage: 'Updating email labels "{target}"',
        },
        batch_modify_email_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.batch_modify_email.completedWithContext",
          defaultMessage: 'Updated email labels "{target}"',
        },
        create_draft_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.create_draft.activeWithContext",
          defaultMessage: 'Creating draft "{itemName}"',
        },
        create_draft_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.create_draft.completedWithContext",
          defaultMessage: 'Created draft "{itemName}"',
        },
        create_draft_activeWithRecipient: {
          id: "localConversation.mcpToolActivity.gmail.create_draft.activeWithRecipient",
          defaultMessage: "Creating draft to {recipientName}",
        },
        create_draft_completedWithRecipient: {
          id: "localConversation.mcpToolActivity.gmail.create_draft.completedWithRecipient",
          defaultMessage: "Created draft to {recipientName}",
        },
        create_label_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.create_label.activeWithContext",
          defaultMessage: 'Creating label "{itemName}"',
        },
        create_label_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.create_label.completedWithContext",
          defaultMessage: 'Created label "{itemName}"',
        },
        forward_emails_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.forward_emails.activeWithContext",
          defaultMessage: 'Forwarding emails "{itemName}"',
        },
        forward_emails_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.forward_emails.completedWithContext",
          defaultMessage: 'Forwarded emails "{itemName}"',
        },
        forward_emails_activeWithRecipient: {
          id: "localConversation.mcpToolActivity.gmail.forward_emails.activeWithRecipient",
          defaultMessage: "Forwarding emails to {recipientName}",
        },
        forward_emails_completedWithRecipient: {
          id: "localConversation.mcpToolActivity.gmail.forward_emails.completedWithRecipient",
          defaultMessage: "Forwarded emails to {recipientName}",
        },
        list_labels_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.list_labels.activeWithContext",
          defaultMessage: 'Listing labels "{target}"',
        },
        list_labels_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.list_labels.completedWithContext",
          defaultMessage: 'Listed labels "{target}"',
        },
        read_attachment_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.read_attachment.activeWithContext",
          defaultMessage: 'Reading attachment "{itemName}"',
        },
        read_attachment_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.read_attachment.completedWithContext",
          defaultMessage: 'Read attachment "{itemName}"',
        },
        read_email_thread_activeWithContext: {
          id: "codex.mcpTool.gmail.readThreadEmails.active",
          defaultMessage: "Reading thread emails",
        },
        read_email_thread_completedWithContext: {
          id: "codex.mcpTool.gmail.readThreadEmails.completed",
          defaultMessage: "Read thread emails",
        },
        read_email_thread_completedCount: {
          id: "codex.mcpTool.gmail.readThreadEmails.completedCount",
          defaultMessage: "Read {count, plural, one {a thread email} other {{count, number} thread emails}}",
        },
        search_emails_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.search_emails.activeWithContext",
          defaultMessage: 'Searching emails "{query}"',
        },
        search_emails_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.search_emails.completedWithContext",
          defaultMessage: 'Searched emails "{query}"',
        },
        search_emails_completedCount: {
          id: "codex.mcpTool.gmail.searchedEmailsCount",
          defaultMessage: "Searched {count, plural, one {an email} other {{count, number} emails}}",
        },
        send_email_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.send_email.activeWithContext",
          defaultMessage: 'Sending email "{itemName}"',
        },
        send_email_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.send_email.completedWithContext",
          defaultMessage: 'Sent email "{itemName}"',
        },
        send_email_activeWithRecipient: {
          id: "localConversation.mcpToolActivity.gmail.send_email.activeWithRecipient",
          defaultMessage: "Sending email to {recipientName}",
        },
        send_email_completedWithRecipient: {
          id: "localConversation.mcpToolActivity.gmail.send_email.completedWithRecipient",
          defaultMessage: "Sent email to {recipientName}",
        },
        send_email_activeWithItemNameAndRecipient: {
          id: "localConversation.mcpToolActivity.gmail.send_email.activeWithItemNameAndRecipient",
          defaultMessage: "Sending email \u201C{itemName}\u201D to {recipientName}",
        },
        send_email_completedWithItemNameAndRecipient: {
          id: "localConversation.mcpToolActivity.gmail.send_email.completedWithItemNameAndRecipient",
          defaultMessage: "Sent email \u201C{itemName}\u201D to {recipientName}",
        },
        update_draft_activeWithContext: {
          id: "localConversation.mcpToolActivity.gmail.update_draft.activeWithContext",
          defaultMessage: 'Updating draft "{itemName}"',
        },
        update_draft_completedWithContext: {
          id: "localConversation.mcpToolActivity.gmail.update_draft.completedWithContext",
          defaultMessage: 'Updated draft "{itemName}"',
        },
        update_draft_activeWithRecipient: {
          id: "localConversation.mcpToolActivity.gmail.update_draft.activeWithRecipient",
          defaultMessage: "Updating draft to {recipientName}",
        },
        update_draft_completedWithRecipient: {
          id: "localConversation.mcpToolActivity.gmail.update_draft.completedWithRecipient",
          defaultMessage: "Updated draft to {recipientName}",
        },
      }),
      ed = f
        .Ikc({
          attendees: f
            .YOg(f.YjP().trim().min(1).max(320))
            .optional()
            .catch(void 0),
          attendees_to_add: f
            .YOg(f.YjP().trim().min(1).max(320))
            .optional()
            .catch(void 0),
          attendees_to_remove: f
            .YOg(f.YjP().trim().min(1).max(320))
            .optional()
            .catch(void 0),
          calendar_id: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          calendar_ids: f
            .YOg(f.YjP().trim().min(1))
            .optional()
            .catch(void 0),
          end_time: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          event_id: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          event_ids: f
            .YOg(f.YjP().trim().min(1))
            .optional()
            .catch(void 0),
          max_results: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          response_status: f
            .k5n(["accepted", "declined", "tentative"])
            .optional()
            .catch(void 0),
          response_timezone_str: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          start_time: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          time_max: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          time_min: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          timezone_str: f
            .YjP()
            .trim()
            .min(1)
            .optional()
            .catch(void 0),
          title: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
        })
        .strip(),
      ep = {
        batch_read_event:
          ((o = (e, t) => {
            let a = e.toolArguments?.event_ids?.length
            return null == a || 0 === a
              ? "active" === t
                ? e.intl.formatMessage(eg.read_event_active)
                : e.intl.formatMessage(eg.read_event_completed)
              : "active" === t
                ? e.intl.formatMessage(eg.batch_read_event_activeWithCount, { count: a })
                : e.intl.formatMessage(eg.batch_read_event_completedWithCount, { count: a })
          }),
          { active: (e) => o(e, "active"), completed: (e) => o(e, "completed") }),
        create_event: (0, W.PM)({
          getItemName: ({ title: e }) => e,
          getMessages: () => (0, W.vP)(eg, "create_event", "WithContext"),
          maxPreviewLength: 40,
          approval: (e) =>
            ev(e, { fallback: eg.create_event_approval, withContext: eg.create_event_approvalWithContext }),
        }),
        delete_event: (0, W.Jw)(
          () => ({ active: eg.delete_event_active, completed: eg.delete_event_completed }),
          () => ({ descriptor: eg.delete_event_approval }),
        ),
        get_availability:
          ((i = (e, t) => {
            let a = e.toolArguments?.calendar_ids
            if (null == a || 0 === a.length)
              return "active" === t
                ? e.intl.formatMessage(eg.get_availability_active)
                : e.intl.formatMessage(eg.get_availability_completed)
            let o = a.filter((e) => "primary" !== e && e.includes("@"))
            return 1 === o.length
              ? "active" === t
                ? e.intl.formatMessage(eg.get_availability_activeWithCalendar, { calendar: o[0] })
                : e.intl.formatMessage(eg.get_availability_completedWithCalendar, { calendar: o[0] })
              : a.length > 1
                ? "active" === t
                  ? e.intl.formatMessage(eg.get_availability_activeWithCount, { count: a.length })
                  : e.intl.formatMessage(eg.get_availability_completedWithCount, { count: a.length })
                : "active" === t
                  ? e.intl.formatMessage(eg.get_availability_active)
                  : e.intl.formatMessage(eg.get_availability_completed)
          }),
          { active: (e) => i(e, "active"), completed: (e) => i(e, "completed") }),
        respond_event:
          ((l = (e, t) => {
            let a = e.toolArguments?.response_status
            if (null == a)
              return "active" === t
                ? e.intl.formatMessage(eg.respond_event_active)
                : e.intl.formatMessage(eg.respond_event_completed)
            let o = {
              accepted: { active: eg.respond_event_acceptedActive, completed: eg.respond_event_acceptedCompleted },
              declined: { active: eg.respond_event_declinedActive, completed: eg.respond_event_declinedCompleted },
              tentative: { active: eg.respond_event_tentativeActive, completed: eg.respond_event_tentativeCompleted },
            }
            return e.intl.formatMessage(o[a][t])
          }),
          {
            active: (e) => l(e, "active"),
            completed: (e) => l(e, "completed"),
            approval: (e) => {
              let t = e.response_status
              return null == t
                ? { descriptor: eg.respond_event_approval }
                : {
                    descriptor: {
                      accepted: eg.respond_event_approvalAccepted,
                      declined: eg.respond_event_approvalDeclined,
                      tentative: eg.respond_event_approvalTentative,
                    }[t],
                  }
            },
          }),
        search: (0, W.Ep)({
          getMessages: () => ({
            completedCount: eg.searched_events_completedCount,
            withoutContext: { active: eg.search_active, completed: eg.search_completed },
            withContext: { active: eg.search_activeWithContext, completed: eg.search_completedWithContext },
          }),
          getQuery: ({ query: e }) => e,
          maxPreviewLength: 40,
          preferredKeys: ["events", "results", "items"],
          shouldIncludeResultCount: ({ max_results: e }) => null != e,
        }),
        search_events: (0, W.Ep)({
          getMessages: () => ({
            completedCount: eg.searched_events_completedCount,
            withoutContext: { active: eg.search_events_active, completed: eg.search_events_completed },
            withContext: {
              active: eg.search_events_activeWithContext,
              completed: eg.search_events_completedWithContext,
            },
          }),
          getQuery: ({ query: e }) => e,
          maxPreviewLength: 40,
          preferredKeys: ["events", "results", "items"],
          shouldIncludeResultCount: ({ max_results: e }) => null != e,
        }),
        search_events_all_fields: (0, W.Jw)(() => ({
          active: eg.search_events_active,
          completed: eg.search_events_completed,
        })),
        update_event: (0, W.PM)({
          getItemName: ({ title: e }) => e,
          getMessages: () => (0, W.vP)(eg, "update_event", "WithContext"),
          maxPreviewLength: 40,
          approval: (e) =>
            ev(e, { fallback: eg.update_event_approval, withContext: eg.update_event_approvalWithContext }),
        }),
      },
      em = (0, W.Ys)({ appRegistryKey: "google calendar", getMessages: () => eg, toolArgumentsSchema: ed, tools: ep }),
      e_ = (0, W.mg)({ toolArgumentsSchema: ed, tools: ep })
    function ev(e, { fallback: t, withContext: a }) {
      let o = (0, W.kF)({ maxLength: 40, value: e.title }),
        i = eu(e.start_time),
        l = eu(e.end_time),
        s = e.attendees?.join(", ") ?? "",
        c = e.attendees_to_add?.join(", ") ?? "",
        n = e.attendees_to_remove?.join(", ") ?? ""
      return null == o && null == i && null == l && 0 === s.length && 0 === c.length && 0 === n.length
        ? { descriptor: t }
        : {
            descriptor: a,
            values: {
              attendees: s,
              attendeesToAdd: c,
              attendeesToRemove: n,
              endTime: l ?? 0,
              hasAttendees: s.length > 0 ? "yes" : "no",
              hasAttendeesToAdd: c.length > 0 ? "yes" : "no",
              hasAttendeesToRemove: n.length > 0 ? "yes" : "no",
              hasEndTime: null == l ? "no" : "yes",
              hasStartTime: null == i ? "no" : "yes",
              hasTitle: null == o ? "no" : "yes",
              itemName: o ?? "",
              startTime: i ?? 0,
            },
          }
    }
    function eu(e) {
      if (null == e) return null
      let t = Date.parse(e)
      return Number.isFinite(t) ? t : null
    }
    let eg = (0, h.YK)({
      create_event_approval: {
        id: "localConversation.mcpToolApproval.googleCalendar.create_event.fallback",
        defaultMessage: "Allow Google Calendar to create an event?",
      },
      create_event_approvalWithContext: {
        id: "localConversation.mcpToolApproval.googleCalendar.create_event.context",
        defaultMessage:
          'Allow Google Calendar to create{hasTitle, select, yes { event "{itemName}"} other { an event}}{hasStartTime, select, yes { on {startTime, date, medium} at {startTime, time, short}} other {}}{hasEndTime, select, yes { until {endTime, date, medium} at {endTime, time, short}} other {}}{hasAttendees, select, yes { with {attendees}} other {}}?',
      },
      delete_event_approval: {
        id: "localConversation.mcpToolApproval.googleCalendar.delete_event.fallback",
        defaultMessage: "Allow Google Calendar to delete an event?",
      },
      respond_event_approval: {
        id: "localConversation.mcpToolApproval.googleCalendar.respond_event.fallback",
        defaultMessage: "Allow Google Calendar to respond to an event?",
      },
      respond_event_approvalAccepted: {
        id: "localConversation.mcpToolApproval.googleCalendar.respond_event.accepted",
        defaultMessage: "Allow Google Calendar to accept an event?",
      },
      respond_event_approvalDeclined: {
        id: "localConversation.mcpToolApproval.googleCalendar.respond_event.declined",
        defaultMessage: "Allow Google Calendar to decline an event?",
      },
      respond_event_approvalTentative: {
        id: "localConversation.mcpToolApproval.googleCalendar.respond_event.tentative",
        defaultMessage: "Allow Google Calendar to mark an event tentative?",
      },
      update_event_approval: {
        id: "localConversation.mcpToolApproval.googleCalendar.update_event.fallback",
        defaultMessage: "Allow Google Calendar to update an event?",
      },
      update_event_approvalWithContext: {
        id: "localConversation.mcpToolApproval.googleCalendar.update_event.context",
        defaultMessage:
          'Allow Google Calendar to update{hasTitle, select, yes { event "{itemName}"} other { an event}}{hasStartTime, select, yes { to start on {startTime, date, medium} at {startTime, time, short}} other {}}{hasEndTime, select, yes { to end on {endTime, date, medium} at {endTime, time, short}} other {}}{hasAttendeesToAdd, select, yes { and add {attendeesToAdd}} other {}}{hasAttendeesToRemove, select, yes { and remove {attendeesToRemove}} other {}}?',
      },
      create_event_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.create_event.active",
        defaultMessage: "Creating event",
      },
      create_event_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.create_event.completed",
        defaultMessage: "Created event",
      },
      delete_event_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.delete_event.active",
        defaultMessage: "Deleting event",
      },
      delete_event_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.delete_event.completed",
        defaultMessage: "Deleted event",
      },
      respond_event_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.respond_event.active",
        defaultMessage: "Responding to event",
      },
      respond_event_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.respond_event.completed",
        defaultMessage: "Responded to event",
      },
      update_event_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.update_event.active",
        defaultMessage: "Updating event",
      },
      update_event_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.update_event.completed",
        defaultMessage: "Updated event",
      },
      fetch_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.fetch.active",
        defaultMessage: "Fetching event",
      },
      fetch_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.fetch.completed",
        defaultMessage: "Fetched event",
      },
      get_availability_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.get_availability.active",
        defaultMessage: "Checking availability",
      },
      get_availability_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.get_availability.completed",
        defaultMessage: "Checked availability",
      },
      get_profile_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.get_profile.active",
        defaultMessage: "Getting profile",
      },
      get_profile_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.get_profile.completed",
        defaultMessage: "Got profile",
      },
      read_event_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.read_event.active",
        defaultMessage: "Reading events",
      },
      read_event_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.read_event.completed",
        defaultMessage: "Read events",
      },
      read_event_all_fields_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.read_event_all_fields.active",
        defaultMessage: "Reading event",
      },
      read_event_all_fields_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.read_event_all_fields.completed",
        defaultMessage: "Read event",
      },
      search_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.search.active",
        defaultMessage: "Searching calendar",
      },
      search_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.search.completed",
        defaultMessage: "Searched calendar",
      },
      search_events_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.search_events.active",
        defaultMessage: "Searching events",
      },
      search_events_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.search_events.completed",
        defaultMessage: "Searched events",
      },
      get_colors_active: {
        id: "localConversation.mcpToolActivity.googleCalendar.get_colors.active",
        defaultMessage: "Getting calendar colors",
      },
      get_colors_completed: {
        id: "localConversation.mcpToolActivity.googleCalendar.get_colors.completed",
        defaultMessage: "Got calendar colors",
      },
      create_event_activeWithContext: {
        id: "localConversation.mcpToolActivity.googleCalendar.create_event.activeWithContext",
        defaultMessage: 'Creating event "{itemName}"',
      },
      create_event_completedWithContext: {
        id: "localConversation.mcpToolActivity.googleCalendar.create_event.completedWithContext",
        defaultMessage: 'Created event "{itemName}"',
      },
      update_event_activeWithContext: {
        id: "localConversation.mcpToolActivity.googleCalendar.update_event.activeWithContext",
        defaultMessage: 'Updating event "{itemName}"',
      },
      update_event_completedWithContext: {
        id: "localConversation.mcpToolActivity.googleCalendar.update_event.completedWithContext",
        defaultMessage: 'Updated event "{itemName}"',
      },
      search_activeWithContext: {
        id: "localConversation.mcpToolActivity.googleCalendar.search.activeWithContext",
        defaultMessage: 'Searching calendar "{query}"',
      },
      search_completedWithContext: {
        id: "localConversation.mcpToolActivity.googleCalendar.search.completedWithContext",
        defaultMessage: 'Searched calendar "{query}"',
      },
      search_events_activeWithContext: {
        id: "localConversation.mcpToolActivity.googleCalendar.search_events.activeWithContext",
        defaultMessage: 'Searching events "{query}"',
      },
      search_events_completedWithContext: {
        id: "localConversation.mcpToolActivity.googleCalendar.search_events.completedWithContext",
        defaultMessage: 'Searched events "{query}"',
      },
      searched_events_completedCount: {
        id: "codex.mcpTool.googleCalendar.searchedEventsCount",
        defaultMessage: "Searched {count, plural, one {an event} other {{count, number} events}}",
      },
      batch_read_event_activeWithCount: {
        id: "codex.mcpTool.googleCalendar.readEventsCount.active",
        defaultMessage: "Reading {count, plural, one {an event} other {{count, number} events}}",
      },
      batch_read_event_completedWithCount: {
        id: "codex.mcpTool.googleCalendar.readEventsCount.completed",
        defaultMessage: "Read {count, plural, one {an event} other {{count, number} events}}",
      },
      get_availability_activeWithCalendar: {
        id: "codex.mcpTool.googleCalendar.checkedAvailabilityFor.active",
        defaultMessage: "Checking availability for {calendar}",
      },
      get_availability_completedWithCalendar: {
        id: "codex.mcpTool.googleCalendar.checkedAvailabilityFor.completed",
        defaultMessage: "Checked availability for {calendar}",
      },
      get_availability_activeWithCount: {
        id: "codex.mcpTool.googleCalendar.checkedAvailabilityAcross.active",
        defaultMessage:
          "Checking availability across {count, plural, one {a calendar} other {{count, number} calendars}}",
      },
      get_availability_completedWithCount: {
        id: "codex.mcpTool.googleCalendar.checkedAvailabilityAcross.completed",
        defaultMessage:
          "Checked availability across {count, plural, one {a calendar} other {{count, number} calendars}}",
      },
      respond_event_acceptedActive: {
        id: "codex.mcpTool.googleCalendar.acceptingEvent",
        defaultMessage: "Accepting event",
      },
      respond_event_acceptedCompleted: {
        id: "codex.mcpTool.googleCalendar.acceptedEvent",
        defaultMessage: "Accepted event",
      },
      respond_event_declinedActive: {
        id: "codex.mcpTool.googleCalendar.decliningEvent",
        defaultMessage: "Declining event",
      },
      respond_event_declinedCompleted: {
        id: "codex.mcpTool.googleCalendar.declinedEvent",
        defaultMessage: "Declined event",
      },
      respond_event_tentativeActive: {
        id: "codex.mcpTool.googleCalendar.markingEventTentative",
        defaultMessage: "Marking event tentative",
      },
      respond_event_tentativeCompleted: {
        id: "codex.mcpTool.googleCalendar.markedEventTentative",
        defaultMessage: "Marked event tentative",
      },
    })
    var eh = a("WaUs"),
      ef = a("csnw")
    let eC = ["documents", "files", "items", "results"],
      ey = f
        .YjP()
        .trim()
        .min(5)
        .max(200)
        .regex(/^[a-zA-Z0-9_-]+$/)
        .optional()
        .catch(void 0),
      eM = f
        .YjP()
        .trim()
        .min(1)
        .max(500)
        .pipe(f.OZ5({ protocol: /^https$/, hostname: /^(?:www\.)?(?:docs|drive)\.google\.com$/i }))
        .optional()
        .catch(void 0),
      eA = f
        .Ikc({
          file_name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
        })
        .strip()
        .optional()
        .catch(void 0),
      eT = f
        .Ikc({
          anyone_at_company: f
            .zMY()
            .optional()
            .catch(void 0),
          document_id: ey,
          document_url: eM,
          email: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          fileId: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          file_name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          file_uri: eA,
          filename: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          id: ey,
          name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          new_file_name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          new_title: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          permission: f
            .k5n(["reader", "writer", "commenter", "owner"])
            .optional()
            .catch(void 0),
          presentation_id: ey,
          presentation_url: eM,
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          range: f
            .YjP()
            .trim()
            .min(1)
            .max(100)
            .optional()
            .catch(void 0),
          ranges: f
            .YOg(f.YjP().trim().min(1).max(100))
            .min(1)
            .max(100)
            .optional()
            .catch(void 0),
          source_file: eA,
          source_sheet_name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          spreadsheet_id: ey,
          spreadsheet_url: eM,
          template_presentation_id: ey,
          template_presentation_url: eM,
          title: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          top_k: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          url: eM,
          user_email: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
        })
        .strip(),
      eb = {
        create_file: (0, W.PM)({
          getItemName: ({ title: e }) => e,
          getMessages: () => (0, W.vP)(eR, "create_file", "WithContext"),
          maxPreviewLength: 40,
          approval: (e) =>
            eW(e, { fallback: eR.create_file_approval, withItemName: eR.create_file_approvalWithContext }),
        }),
        copy_file: (0, W.PM)({
          getItemName: ({ new_title: e }) => e,
          getMessages: () => (0, W.vP)(eR, "copy_file", "WithContext"),
          maxPreviewLength: 40,
          approval: function (e) {
            let t = (0, W.kF)({ maxLength: 40, value: e.new_title }),
              a = ej(e)
            return null == t || null == a
              ? { descriptor: eR.copy_file_approval }
              : { descriptor: eR.copy_file_approvalWithContext, url: a, values: { itemName: t } }
          },
        }),
        create_folder: (0, W.PM)({
          getItemName: ({ name: e }) => e,
          getMessages: () => (0, W.vP)(eR, "create_folder", "WithContext"),
          maxPreviewLength: 40,
          approval: (e) =>
            eW(e, { fallback: eR.create_folder_approval, withItemName: eR.create_folder_approvalWithContext }),
        }),
        create_presentation_from_template: (0, W.PM)({
          getItemName: ({ title: e }) => e,
          getMessages: () => (0, W.vP)(eR, "create_presentation_from_template", "WithContext"),
          maxPreviewLength: 40,
          approval: function (e) {
            let t = (0, W.kF)({ maxLength: 40, value: e.title }),
              a = e.template_presentation_url
            return (null == a &&
              null != e.template_presentation_id &&
              (a = `https://docs.google.com/presentation/d/${e.template_presentation_id}/edit`),
            null == t || null == a)
              ? { descriptor: eR.create_presentation_from_template_approval }
              : {
                  descriptor: eR.create_presentation_from_template_approvalWithContext,
                  url: a,
                  values: { itemName: t },
                }
          },
        }),
        delete_file: (0, W.Jw)(
          () => ({ active: eR.delete_file_active, completed: eR.delete_file_completed }),
          (e) => ek(e, { fallback: eR.delete_file_approval, withUrl: eR.delete_file_approvalWithContext }),
        ),
        duplicate_sheet_in_new_spreadsheet: (0, W.Jw)(
          () => ({
            active: eR.duplicate_sheet_in_new_spreadsheet_active,
            completed: eR.duplicate_sheet_in_new_spreadsheet_completed,
          }),
          function (e) {
            let t = (0, W.kF)({ maxLength: 40, value: e.source_sheet_name }),
              a = (0, W.kF)({ maxLength: 40, value: e.new_file_name })
            return null == t || null == a
              ? { descriptor: eR.duplicate_sheet_in_new_spreadsheet_approval }
              : {
                  descriptor: eR.duplicate_sheet_in_new_spreadsheet_approvalWithContext,
                  values: { sourceSheetName: t, newFileName: a },
                }
          },
        ),
        import_document: (0, W.Jw)(
          () => ({ active: eR.import_document_active, completed: eR.import_document_completed }),
          (e) => eW(e, { fallback: eR.import_document_approval, withItemName: eR.import_document_approvalWithContext }),
        ),
        import_presentation: (0, W.PM)({
          getItemName: ({ title: e }) => e,
          getMessages: () => (0, W.vP)(eR, "import_presentation", "WithContext"),
          maxPreviewLength: 40,
          approval: (e) =>
            eW(e, {
              fallback: eR.import_presentation_approval,
              withItemName: eR.import_presentation_approvalWithContext,
            }),
        }),
        import_spreadsheet: (0, W.Jw)(
          () => ({ active: eR.import_spreadsheet_active, completed: eR.import_spreadsheet_completed }),
          (e) =>
            eW(e, {
              fallback: eR.import_spreadsheet_approval,
              withItemName: eR.import_spreadsheet_approvalWithContext,
            }),
        ),
        list_folder: {
          active: ({ intl: e }) => e.formatMessage(eR.list_folder_active),
          completed: (e) => {
            if (e.toolArguments?.top_k == null) return e.intl.formatMessage(eR.list_folder_completed)
            let t = eq(e.toolResult)
            return null == t
              ? e.intl.formatMessage(eR.list_folder_completed)
              : e.intl.formatMessage(eR.list_folder_completedCount, { count: t })
          },
        },
        recent_documents: {
          active: ({ intl: e }) => e.formatMessage(eR.recent_documents_active),
          completed: (e) => {
            if (e.toolArguments?.top_k == null) return e.intl.formatMessage(eR.recent_documents_completed)
            let t = eq(e.toolResult)
            return null == t
              ? e.intl.formatMessage(eR.recent_documents_completed)
              : e.intl.formatMessage(eR.recent_documents_completedCount, { count: t })
          },
        },
        get_document: eP(() => ({
          active: eR.get_document_active,
          completed: eR.get_document_completed,
          completedWithContext: eR.get_document_completedWithContext,
        })),
        get_file_metadata: eP(() => ({
          active: eR.get_file_metadata_active,
          completed: eR.get_file_metadata_completed,
          completedWithContext: eR.get_file_metadata_completedWithContext,
        })),
        fetch: eP(() => ({
          active: eR.fetch_active,
          completed: eR.fetch_completed,
          completedWithContext: eR.fetch_completedWithContext,
        })),
        get_presentation: eP(() => ({
          active: eR.get_presentation_active,
          completed: eR.get_presentation_completed,
          completedWithContext: eR.get_presentation_completedWithContext,
        })),
        get_spreadsheet_cells: (0, W.lu)({
          getMessages: () => (0, W.vP)(eR, "get_spreadsheet_cells", "WithContext"),
          getValue: ({ ranges: e }) => e?.join(", "),
          maxPreviewLength: 40,
          valueName: "target",
        }),
        get_spreadsheet_metadata: eP(() => ({
          active: eR.get_spreadsheet_metadata_active,
          completed: eR.get_spreadsheet_metadata_completed,
          completedWithContext: eR.get_spreadsheet_metadata_completedWithContext,
        })),
        get_spreadsheet_range: (0, W.lu)({
          getMessages: () => (0, W.vP)(eR, "get_spreadsheet_range", "WithContext"),
          getValue: ({ range: e }) => e,
          maxPreviewLength: 40,
          valueName: "target",
        }),
        search: (0, W.lu)({
          getMessages: () => (0, W.vP)(eR, "search", "WithContext"),
          getValue: ({ query: e }) => e,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search_spreadsheet_rows: (0, W.lu)({
          getMessages: () => (0, W.vP)(eR, "search_spreadsheet_rows", "WithContext"),
          getValue: ({ query: e }) => e,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        batch_update_document: (0, W.Jw)(
          () => ({ active: eR.batch_update_document_active, completed: eR.batch_update_document_completed }),
          (e) =>
            ek(e, {
              fallback: eR.batch_update_document_approval,
              withUrl: eR.batch_update_document_approvalWithContext,
            }),
        ),
        update_file: (0, W.Jw)(
          () => ({ active: eR.update_file_active, completed: eR.update_file_completed }),
          (e) => ek(e, { fallback: eR.update_file_approval, withUrl: eR.update_file_approvalWithContext }),
        ),
        share_file: (0, W.lu)({
          getMessages: () => (0, W.vP)(eR, "share_file", "WithRecipient"),
          getValue: ({ user_email: e }) => e,
          maxPreviewLength: 40,
          valueName: "recipientName",
          approval: function (e) {
            let t = ej(e),
              a = e.permission
            if (null == t || null == a) return { descriptor: eR.share_file_approval }
            if (!0 === e.anyone_at_company)
              return { descriptor: eR.share_file_approvalWithCompanyAndPermission, url: t, values: { permission: a } }
            let o = (0, W.kF)({ maxLength: 40, value: e.user_email })
            return null == o
              ? { descriptor: eR.share_file_approval }
              : {
                  descriptor: eR.share_file_approvalWithRecipientAndPermission,
                  url: t,
                  values: { permission: a, recipientName: o },
                }
          },
        }),
        bulk_update_file_comments: (0, W.Jw)(
          () => ({ active: eR.bulk_update_file_comments_active, completed: eR.bulk_update_file_comments_completed }),
          (e) =>
            ek(e, {
              fallback: eR.bulk_update_file_comments_approval,
              withUrl: eR.bulk_update_file_comments_approvalWithContext,
            }),
        ),
        batch_update_presentation: (0, W.Jw)(
          () => ({ active: eR.batch_update_presentation_active, completed: eR.batch_update_presentation_completed }),
          (e) =>
            ek(e, {
              fallback: eR.batch_update_presentation_approval,
              withUrl: eR.batch_update_presentation_approvalWithContext,
            }),
        ),
        batch_update_spreadsheet: (0, W.Jw)(
          () => ({ active: eR.batch_update_spreadsheet_active, completed: eR.batch_update_spreadsheet_completed }),
          (e) =>
            ek(e, {
              fallback: eR.batch_update_spreadsheet_approval,
              withUrl: eR.batch_update_spreadsheet_approvalWithContext,
            }),
        ),
        upload_file: (0, W.Jw)(
          () => ({ active: eR.upload_file_active, completed: eR.upload_file_completed }),
          (e) => eW(e, { fallback: eR.upload_file_approval, withItemName: eR.upload_file_approvalWithContext }),
        ),
      },
      ew = (0, W.Ys)({ appRegistryKey: "google drive", getMessages: () => eR, toolArgumentsSchema: eT, tools: eb }),
      ex = (0, W.mg)({ toolArgumentsSchema: eT, tools: eb })
    function eW(e, { fallback: t, withItemName: a }) {
      let o = (0, W.kF)({
        maxLength: 40,
        value: e.title ?? e.name ?? e.filename ?? e.file_name ?? e.source_file?.file_name ?? e.file_uri?.file_name,
      })
      return null == o ? { descriptor: t } : { descriptor: a, values: { itemName: o } }
    }
    function ek(e, { fallback: t, withUrl: a }) {
      let o = ej(e)
      return null == o ? { descriptor: t } : { descriptor: a, url: o }
    }
    function ej(e) {
      let t = e.url ?? e.document_url ?? e.presentation_url ?? e.spreadsheet_url
      if (null != t) return t
      if (null != e.document_id) return `https://docs.google.com/document/d/${e.document_id}/edit`
      if (null != e.presentation_id) return `https://docs.google.com/presentation/d/${e.presentation_id}/edit`
      if (null != e.spreadsheet_id) return `https://docs.google.com/spreadsheets/d/${e.spreadsheet_id}/edit`
      let a = e.fileId ?? e.id
      if (null != a) {
        let e = ey.parse(a)
        return null != e ? `https://drive.google.com/file/d/${e}` : eM.parse(a)
      }
    }
    function eP(e) {
      return {
        active: ({ intl: t }) => t.formatMessage(e().active),
        completed: ({ intl: t, toolResult: a }) => {
          let o = (0, W.kF)({ maxLength: 40, value: (0, eh.m)((0, ef.O)(a))?.title ?? void 0 }),
            i = e()
          return null == o ? t.formatMessage(i.completed) : t.formatMessage(i.completedWithContext, { itemName: o })
        },
      }
    }
    function eq(e) {
      return (0, ef.o)({ preferredKeys: eC, toolResult: e })
    }
    let eR = (0, h.YK)({
        create_file_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.create_file.fallback",
          defaultMessage: "Allow Google Drive to create a file?",
        },
        create_file_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.create_file.context",
          defaultMessage: 'Allow Google Drive to create file "{itemName}"?',
        },
        create_file_active: {
          id: "localConversation.mcpToolActivity.googleDrive.create_file.active",
          defaultMessage: "Creating file",
        },
        create_file_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.create_file.completed",
          defaultMessage: "Created file",
        },
        create_file_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.create_file.activeWithContext",
          defaultMessage: 'Creating file "{itemName}"',
        },
        create_file_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.create_file.completedWithContext",
          defaultMessage: 'Created file "{itemName}"',
        },
        copy_file_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.copy_file.fallback",
          defaultMessage: "Allow Google Drive to copy file?",
        },
        copy_file_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.copy_file.context",
          defaultMessage: 'Allow Google Drive to create a copy of <link>this file</link> called "{itemName}"?',
        },
        copy_file_active: {
          id: "localConversation.mcpToolActivity.googleDrive.copy_file.active",
          defaultMessage: "Copying file",
        },
        copy_file_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.copy_file.completed",
          defaultMessage: "Copied file",
        },
        copy_file_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.copy_file.activeWithContext",
          defaultMessage: 'Copying file "{itemName}"',
        },
        copy_file_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.copy_file.completedWithContext",
          defaultMessage: 'Copied file "{itemName}"',
        },
        create_folder_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.create_folder.fallback",
          defaultMessage: "Allow Google Drive to create a folder?",
        },
        create_folder_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.create_folder.context",
          defaultMessage: 'Allow Google Drive to create folder "{itemName}"?',
        },
        create_folder_active: {
          id: "localConversation.mcpToolActivity.googleDrive.create_folder.active",
          defaultMessage: "Creating folder",
        },
        create_folder_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.create_folder.completed",
          defaultMessage: "Created folder",
        },
        create_folder_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.create_folder.activeWithContext",
          defaultMessage: 'Creating folder "{itemName}"',
        },
        create_folder_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.create_folder.completedWithContext",
          defaultMessage: 'Created folder "{itemName}"',
        },
        create_presentation_from_template_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.create_presentation_from_template.fallback",
          defaultMessage: "Allow Google Drive to create a presentation?",
        },
        create_presentation_from_template_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.create_presentation_from_template.context",
          defaultMessage: 'Allow Google Drive to create presentation "{itemName}" from <link>this template</link>?',
        },
        create_presentation_from_template_active: {
          id: "localConversation.mcpToolActivity.googleDrive.create_presentation_from_template.active",
          defaultMessage: "Creating presentation",
        },
        create_presentation_from_template_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.create_presentation_from_template.completed",
          defaultMessage: "Created presentation",
        },
        create_presentation_from_template_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.create_presentation_from_template.activeWithContext",
          defaultMessage: 'Creating presentation "{itemName}"',
        },
        create_presentation_from_template_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.create_presentation_from_template.completedWithContext",
          defaultMessage: 'Created presentation "{itemName}"',
        },
        delete_file_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.delete_file.fallback",
          defaultMessage: "Allow Google Drive to delete a file?",
        },
        delete_file_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.delete_file.context",
          defaultMessage: "Allow Google Drive to delete <link>this file</link>?",
        },
        delete_file_active: {
          id: "localConversation.mcpToolActivity.googleDrive.delete_file.active",
          defaultMessage: "Deleting file",
        },
        delete_file_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.delete_file.completed",
          defaultMessage: "Deleted file",
        },
        download_file_active: {
          id: "localConversation.mcpToolActivity.googleDrive.download_file.active",
          defaultMessage: "Downloading file",
        },
        download_file_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.download_file.completed",
          defaultMessage: "Downloaded file",
        },
        duplicate_sheet_in_new_spreadsheet_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.duplicate_sheet_in_new_spreadsheet.fallback",
          defaultMessage: "Allow Google Drive to duplicate sheet?",
        },
        duplicate_sheet_in_new_spreadsheet_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.duplicate_sheet_in_new_spreadsheet.context",
          defaultMessage:
            'Allow Google Drive to duplicate sheet "{sourceSheetName}" into new spreadsheet "{newFileName}"?',
        },
        duplicate_sheet_in_new_spreadsheet_active: {
          id: "localConversation.mcpToolActivity.googleDrive.duplicate_sheet_in_new_spreadsheet.active",
          defaultMessage: "Duplicating sheet",
        },
        duplicate_sheet_in_new_spreadsheet_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.duplicate_sheet_in_new_spreadsheet.completed",
          defaultMessage: "Duplicated sheet",
        },
        export_file_active: {
          id: "localConversation.mcpToolActivity.googleDrive.export_file.active",
          defaultMessage: "Exporting file",
        },
        export_file_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.export_file.completed",
          defaultMessage: "Exported file",
        },
        import_document_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.import_document.fallback",
          defaultMessage: "Allow Google Drive to import document?",
        },
        import_document_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.import_document.context",
          defaultMessage: 'Allow Google Drive to import document "{itemName}"?',
        },
        import_document_active: {
          id: "localConversation.mcpToolActivity.googleDrive.import_document.active",
          defaultMessage: "Importing document",
        },
        import_document_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.import_document.completed",
          defaultMessage: "Imported document",
        },
        import_presentation_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.import_presentation.fallback",
          defaultMessage: "Allow Google Drive to import presentation?",
        },
        import_presentation_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.import_presentation.context",
          defaultMessage: 'Allow Google Drive to import presentation "{itemName}"?',
        },
        import_presentation_active: {
          id: "localConversation.mcpToolActivity.googleDrive.import_presentation.active",
          defaultMessage: "Importing presentation",
        },
        import_presentation_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.import_presentation.completed",
          defaultMessage: "Imported presentation",
        },
        import_presentation_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.import_presentation.activeWithContext",
          defaultMessage: 'Importing presentation "{itemName}"',
        },
        import_presentation_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.import_presentation.completedWithContext",
          defaultMessage: 'Imported presentation "{itemName}"',
        },
        import_spreadsheet_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.import_spreadsheet.fallback",
          defaultMessage: "Allow Google Drive to import spreadsheet?",
        },
        import_spreadsheet_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.import_spreadsheet.context",
          defaultMessage: 'Allow Google Drive to import spreadsheet "{itemName}"?',
        },
        import_spreadsheet_active: {
          id: "localConversation.mcpToolActivity.googleDrive.import_spreadsheet.active",
          defaultMessage: "Importing spreadsheet",
        },
        import_spreadsheet_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.import_spreadsheet.completed",
          defaultMessage: "Imported spreadsheet",
        },
        list_drives_active: {
          id: "localConversation.mcpToolActivity.googleDrive.list_drives.active",
          defaultMessage: "Listing drives",
        },
        list_drives_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.list_drives.completed",
          defaultMessage: "Listed drives",
        },
        list_file_revisions_active: {
          id: "localConversation.mcpToolActivity.googleDrive.list_file_revisions.active",
          defaultMessage: "Listing file revisions",
        },
        list_file_revisions_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.list_file_revisions.completed",
          defaultMessage: "Listed file revisions",
        },
        list_folder_active: {
          id: "localConversation.mcpToolActivity.googleDrive.list_folder.active",
          defaultMessage: "Listing folder",
        },
        list_folder_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.list_folder.completed",
          defaultMessage: "Listed folder",
        },
        list_folder_completedCount: {
          id: "codex.mcpTool.googleDrive.listedFolderItemsCount",
          defaultMessage: "Listed {count, plural, one {a folder item} other {{count, number} folder items}}",
        },
        recent_documents_active: {
          id: "localConversation.mcpToolActivity.googleDrive.recent_documents.active",
          defaultMessage: "Getting recent documents",
        },
        recent_documents_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.recent_documents.completed",
          defaultMessage: "Got recent documents",
        },
        recent_documents_completedCount: {
          id: "codex.mcpTool.googleDrive.gotRecentDocumentsCount",
          defaultMessage: "Got {count, plural, one {a recent document} other {{count, number} recent documents}}",
        },
        get_document_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document.active",
          defaultMessage: "Getting document",
        },
        get_document_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document.completed",
          defaultMessage: "Got document",
        },
        get_document_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document.completedWithContext",
          defaultMessage: 'Got document "{itemName}"',
        },
        get_document_comments_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document_comments.active",
          defaultMessage: "Getting document comments",
        },
        get_document_comments_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document_comments.completed",
          defaultMessage: "Got document comments",
        },
        get_document_tables_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document_tables.active",
          defaultMessage: "Getting document tables",
        },
        get_document_tables_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document_tables.completed",
          defaultMessage: "Got document tables",
        },
        get_document_text_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document_text.active",
          defaultMessage: "Getting document text",
        },
        get_document_text_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document_text.completed",
          defaultMessage: "Got document text",
        },
        get_file_comments_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_file_comments.active",
          defaultMessage: "Getting file comments",
        },
        get_file_comments_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_file_comments.completed",
          defaultMessage: "Got file comments",
        },
        get_file_metadata_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_file_metadata.active",
          defaultMessage: "Getting file metadata",
        },
        get_file_metadata_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_file_metadata.completed",
          defaultMessage: "Got file metadata",
        },
        get_file_metadata_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.get_file_metadata.completedWithContext",
          defaultMessage: 'Got file metadata "{itemName}"',
        },
        fetch_file_revision_active: {
          id: "localConversation.mcpToolActivity.googleDrive.fetch_file_revision.active",
          defaultMessage: "Fetching file revision",
        },
        fetch_file_revision_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.fetch_file_revision.completed",
          defaultMessage: "Fetched file revision",
        },
        fetch_active: {
          id: "localConversation.mcpToolActivity.googleDrive.fetch.active",
          defaultMessage: "Fetching file",
        },
        fetch_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.fetch.completed",
          defaultMessage: "Fetched file",
        },
        fetch_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.fetch.completedWithContext",
          defaultMessage: 'Fetched file "{itemName}"',
        },
        get_presentation_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation.active",
          defaultMessage: "Getting presentation",
        },
        get_presentation_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation.completed",
          defaultMessage: "Got presentation",
        },
        get_presentation_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation.completedWithContext",
          defaultMessage: 'Got presentation "{itemName}"',
        },
        get_presentation_comments_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation_comments.active",
          defaultMessage: "Getting presentation comments",
        },
        get_presentation_comments_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation_comments.completed",
          defaultMessage: "Got presentation comments",
        },
        get_presentation_outline_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation_outline.active",
          defaultMessage: "Getting presentation outline",
        },
        get_presentation_outline_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation_outline.completed",
          defaultMessage: "Got presentation outline",
        },
        get_presentation_tables_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation_tables.active",
          defaultMessage: "Getting presentation tables",
        },
        get_presentation_tables_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation_tables.completed",
          defaultMessage: "Got presentation tables",
        },
        get_presentation_text_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation_text.active",
          defaultMessage: "Getting presentation text",
        },
        get_presentation_text_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_presentation_text.completed",
          defaultMessage: "Got presentation text",
        },
        get_profile_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_profile.active",
          defaultMessage: "Getting profile",
        },
        get_profile_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_profile.completed",
          defaultMessage: "Got profile",
        },
        get_slide_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_slide.active",
          defaultMessage: "Getting slide",
        },
        get_slide_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_slide.completed",
          defaultMessage: "Got slide",
        },
        get_slide_thumbnail_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_slide_thumbnail.active",
          defaultMessage: "Getting slide thumbnail",
        },
        get_slide_thumbnail_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_slide_thumbnail.completed",
          defaultMessage: "Got slide thumbnail",
        },
        get_spreadsheet_cells_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_cells.active",
          defaultMessage: "Getting spreadsheet cells",
        },
        get_spreadsheet_cells_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_cells.completed",
          defaultMessage: "Got spreadsheet cells",
        },
        get_spreadsheet_cells_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_cells.activeWithContext",
          defaultMessage: 'Getting spreadsheet cells "{target}"',
        },
        get_spreadsheet_cells_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_cells.completedWithContext",
          defaultMessage: 'Got spreadsheet cells "{target}"',
        },
        get_spreadsheet_comments_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_comments.active",
          defaultMessage: "Getting spreadsheet comments",
        },
        get_spreadsheet_comments_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_comments.completed",
          defaultMessage: "Got spreadsheet comments",
        },
        get_spreadsheet_metadata_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_metadata.active",
          defaultMessage: "Getting spreadsheet metadata",
        },
        get_spreadsheet_metadata_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_metadata.completed",
          defaultMessage: "Got spreadsheet metadata",
        },
        get_spreadsheet_metadata_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_metadata.completedWithContext",
          defaultMessage: 'Got spreadsheet metadata "{itemName}"',
        },
        get_spreadsheet_range_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_range.active",
          defaultMessage: "Getting spreadsheet range",
        },
        get_spreadsheet_range_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_range.completed",
          defaultMessage: "Got spreadsheet range",
        },
        get_spreadsheet_range_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_range.activeWithContext",
          defaultMessage: 'Getting spreadsheet range "{target}"',
        },
        get_spreadsheet_range_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.get_spreadsheet_range.completedWithContext",
          defaultMessage: 'Got spreadsheet range "{target}"',
        },
        get_document_paragraph_range_active: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document_paragraph_range.active",
          defaultMessage: "Getting paragraph range",
        },
        get_document_paragraph_range_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.get_document_paragraph_range.completed",
          defaultMessage: "Got paragraph range",
        },
        find_document_text_range_active: {
          id: "localConversation.mcpToolActivity.googleDrive.find_document_text_range.active",
          defaultMessage: "Finding text",
        },
        find_document_text_range_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.find_document_text_range.completed",
          defaultMessage: "Found text",
        },
        search_active: {
          id: "localConversation.mcpToolActivity.googleDrive.search.active",
          defaultMessage: "Searching Drive",
        },
        search_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.search.completed",
          defaultMessage: "Searched Drive",
        },
        search_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.search.activeWithContext",
          defaultMessage: 'Searching Drive "{query}"',
        },
        search_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.search.completedWithContext",
          defaultMessage: 'Searched Drive "{query}"',
        },
        search_spreadsheet_rows_active: {
          id: "localConversation.mcpToolActivity.googleDrive.search_spreadsheet_rows.active",
          defaultMessage: "Searching spreadsheet rows",
        },
        search_spreadsheet_rows_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.search_spreadsheet_rows.completed",
          defaultMessage: "Searched spreadsheet rows",
        },
        search_spreadsheet_rows_activeWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.search_spreadsheet_rows.activeWithContext",
          defaultMessage: 'Searching spreadsheet rows "{query}"',
        },
        search_spreadsheet_rows_completedWithContext: {
          id: "localConversation.mcpToolActivity.googleDrive.search_spreadsheet_rows.completedWithContext",
          defaultMessage: 'Searched spreadsheet rows "{query}"',
        },
        batch_update_document_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.batch_update_document.fallback",
          defaultMessage: "Allow Google Drive to update document?",
        },
        batch_update_document_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.batch_update_document.context",
          defaultMessage: "Allow Google Drive to update <link>this document</link>?",
        },
        batch_update_document_active: {
          id: "localConversation.mcpToolActivity.googleDrive.batch_update_document.active",
          defaultMessage: "Updating document",
        },
        batch_update_document_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.batch_update_document.completed",
          defaultMessage: "Updated document",
        },
        update_file_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.update_file.fallback",
          defaultMessage: "Allow Google Drive to update file?",
        },
        update_file_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.update_file.context",
          defaultMessage: "Allow Google Drive to update <link>this file</link>?",
        },
        update_file_active: {
          id: "localConversation.mcpToolActivity.googleDrive.update_file.active",
          defaultMessage: "Updating file",
        },
        update_file_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.update_file.completed",
          defaultMessage: "Updated file",
        },
        share_file_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.share_file.fallback",
          defaultMessage: "Allow Google Drive to share file?",
        },
        share_file_approvalWithRecipientAndPermission: {
          id: "localConversation.mcpToolApproval.googleDrive.share_file.recipientAndPermission",
          defaultMessage:
            'Allow Google Drive to share <link>this file</link> with {recipientName} with "{permission}" permissions?',
        },
        share_file_approvalWithCompanyAndPermission: {
          id: "localConversation.mcpToolApproval.googleDrive.share_file.companyAndPermission",
          defaultMessage:
            'Allow Google Drive to share <link>this file</link> with everyone at your company with "{permission}" permissions?',
        },
        share_file_active: {
          id: "localConversation.mcpToolActivity.googleDrive.share_file.active",
          defaultMessage: "Sharing file",
        },
        share_file_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.share_file.completed",
          defaultMessage: "Shared file",
        },
        share_file_activeWithRecipient: {
          id: "localConversation.mcpToolActivity.googleDrive.share_file.activeWithRecipient",
          defaultMessage: "Sharing file with {recipientName}",
        },
        share_file_completedWithRecipient: {
          id: "localConversation.mcpToolActivity.googleDrive.share_file.completedWithRecipient",
          defaultMessage: "Shared file with {recipientName}",
        },
        bulk_update_file_comments_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.bulk_update_file_comments.fallback",
          defaultMessage: "Allow Google Drive to update file comments?",
        },
        bulk_update_file_comments_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.bulk_update_file_comments.context",
          defaultMessage: "Allow Google Drive to update comments on <link>this file</link>?",
        },
        bulk_update_file_comments_active: {
          id: "localConversation.mcpToolActivity.googleDrive.bulk_update_file_comments.active",
          defaultMessage: "Updating file comments",
        },
        bulk_update_file_comments_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.bulk_update_file_comments.completed",
          defaultMessage: "Updated file comments",
        },
        batch_update_presentation_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.batch_update_presentation.fallback",
          defaultMessage: "Allow Google Drive to update presentation?",
        },
        batch_update_presentation_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.batch_update_presentation.context",
          defaultMessage: "Allow Google Drive to update <link>this presentation</link>?",
        },
        batch_update_presentation_active: {
          id: "localConversation.mcpToolActivity.googleDrive.batch_update_presentation.active",
          defaultMessage: "Updating presentation",
        },
        batch_update_presentation_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.batch_update_presentation.completed",
          defaultMessage: "Updated presentation",
        },
        batch_update_spreadsheet_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.batch_update_spreadsheet.fallback",
          defaultMessage: "Allow Google Drive to update spreadsheet?",
        },
        batch_update_spreadsheet_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.batch_update_spreadsheet.context",
          defaultMessage: "Allow Google Drive to update <link>this spreadsheet</link>?",
        },
        batch_update_spreadsheet_active: {
          id: "localConversation.mcpToolActivity.googleDrive.batch_update_spreadsheet.active",
          defaultMessage: "Updating spreadsheet",
        },
        batch_update_spreadsheet_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.batch_update_spreadsheet.completed",
          defaultMessage: "Updated spreadsheet",
        },
        upload_file_approval: {
          id: "localConversation.mcpToolApproval.googleDrive.upload_file.fallback",
          defaultMessage: "Allow Google Drive to upload file?",
        },
        upload_file_approvalWithContext: {
          id: "localConversation.mcpToolApproval.googleDrive.upload_file.context",
          defaultMessage: 'Allow Google Drive to upload file "{itemName}"?',
        },
        upload_file_active: {
          id: "localConversation.mcpToolActivity.googleDrive.upload_file.active",
          defaultMessage: "Uploading file",
        },
        upload_file_completed: {
          id: "localConversation.mcpToolActivity.googleDrive.upload_file.completed",
          defaultMessage: "Uploaded file",
        },
      }),
      eN = f
        .Ikc({
          assignee: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
          customer: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
          id: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
          issue: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
          issueId: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
          issue_id: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
          name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          project: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          state: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
          team: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
          title: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          type: f
            .YjP()
            .trim()
            .min(1)
            .max(120)
            .optional()
            .catch(void 0),
        })
        .strip(),
      eG = (e = 1e4) =>
        f
          .YjP()
          .trim()
          .min(1)
          .max(e)
          .optional()
          .catch(void 0),
      eL = (e = 1e4) =>
        f
          .YjP()
          .trim()
          .min(1)
          .max(e)
          .nullable()
          .optional()
          .catch(void 0),
      eS = f
        .Ikc({
          assignee: eL(120),
          body: eG(),
          customer: eG(120),
          filename: eG(500),
          id: eG(120),
          initiative: eG(200),
          name: eG(200),
          parentId: eG(120),
          project: eL(200),
          targetDate: eL(200),
          title: eG(200),
          type: eG(120),
        })
        .strip(),
      eD = {
        create_attachment: function (e) {
          return { descriptor: ez.create_attachment_approval, values: (0, W.el)({ filename: eU(e.filename) }) }
        },
        create_issue_label: function (e) {
          return { descriptor: ez.create_issue_label_approval, values: (0, W.el)({ name: eU(e.name) }) }
        },
        delete_attachment: () => ({ descriptor: ez.delete_attachment_approval }),
        delete_comment: () => ({ descriptor: ez.delete_comment_approval }),
        delete_customer: () => ({ descriptor: ez.delete_customer_approval }),
        delete_customer_need: () => ({ descriptor: ez.delete_customer_need_approval }),
        delete_status_update: function (e) {
          return { descriptor: ez.delete_status_update_approval, values: { type: e.type ?? "unknown" } }
        },
        save_comment: function (e, t) {
          var a, o
          return {
            descriptor: ez.save_comment_approval,
            values: {
              ...(0, W.el)({ body: eU(e.body) }),
              action: ((a = t), (o = e.parentId), "create" === a && null != o ? "reply" : a),
            },
          }
        },
        save_customer: function (e, t) {
          return { descriptor: ez.save_customer_approval, values: { ...(0, W.el)({ name: eU(e.name) }), action: t } }
        },
        save_customer_need: function (e, t) {
          return {
            descriptor: ez.save_customer_need_approval,
            values: { ...(0, W.el)({ body: eU(e.body), customer: eU(e.customer) }), action: t },
          }
        },
        save_initiative: function (e, t) {
          let a = eY(e.targetDate)
          return {
            descriptor: ez.save_initiative_approval,
            values: { ...(0, W.el)({ name: eU(e.name) }), action: t, targetDate: a.value, targetDateChange: a.change },
          }
        },
        save_issue: function (e, t) {
          let a = eV(e.project),
            o = eV(e.assignee)
          return {
            descriptor: ez.save_issue_approval,
            values: {
              ...(0, W.el)({ title: eU(e.title) }),
              action: t,
              assignee: o.value,
              assigneeChange: o.change,
              project: a.value,
              projectChange: a.change,
            },
          }
        },
        save_milestone: function (e, t) {
          let a = eY(e.targetDate)
          return {
            descriptor: ez.save_milestone_approval,
            values: {
              ...(0, W.el)({ name: eU(e.name), project: eU(e.project) }),
              action: t,
              targetDate: a.value,
              targetDateChange: a.change,
            },
          }
        },
        save_project: function (e, t) {
          let a = eY(e.targetDate)
          return {
            descriptor: ez.save_project_approval,
            values: { ...(0, W.el)({ name: eU(e.name) }), action: t, targetDate: a.value, targetDateChange: a.change },
          }
        },
        save_status_update: function (e, t) {
          let a = eU("initiative" === e.type ? e.initiative : e.project)
          return {
            descriptor: ez.save_status_update_approval,
            values: { ...(0, W.el)({ body: eU(e.body), target: a }), action: t, type: e.type ?? "unknown" },
          }
        },
      },
      eF = {
        create_issue_label: (0, W.PM)({
          getItemName: (e) => eO(e.name),
          getMessages: () => (0, W.vP)(ez, "create_issue_label", "WithName"),
          maxPreviewLength: 40,
        }),
        get_document: (0, W.lu)({
          getMessages: () => (0, W.vP)(ez, "get_document", "WithIdentifier"),
          getValue: (e) => e$(e.id),
          maxPreviewLength: 40,
          valueName: "identifier",
        }),
        get_initiative: (0, W.PM)({
          getItemName: (e) => eO(e.query),
          getMessages: () => (0, W.vP)(ez, "get_initiative", "WithName"),
          maxPreviewLength: 40,
        }),
        get_issue: (0, W.lu)({
          getValue: (e) => e$(e.issueId ?? e.issue_id ?? e.id),
          getMessages: () => (0, W.vP)(ez, "get_issue", "WithVariant1"),
          maxPreviewLength: 120,
          valueName: "identifier",
        }),
        get_milestone: (0, W.PM)({
          getItemName: (e) => eO(e.query),
          getMessages: () => (0, W.vP)(ez, "get_milestone", "WithName"),
          maxPreviewLength: 40,
        }),
        get_project: (0, W.PM)({
          getItemName: (e) => eO(e.query),
          getMessages: () => (0, W.vP)(ez, "get_project", "WithVariant1"),
          maxPreviewLength: 40,
        }),
        get_team: (0, W.PM)({
          getItemName: (e) => eO(e.query),
          getMessages: () => (0, W.vP)(ez, "get_team", "WithName"),
          maxPreviewLength: 40,
        }),
        get_user: (0, W.PM)({
          getItemName: (e) => eO(e.query),
          getMessages: () => (0, W.vP)(ez, "get_user", "WithName"),
          maxPreviewLength: 40,
        }),
        list_issues:
          ((s = (e, t) => {
            let a = e.toolArguments
            if (null == a) return e.intl.formatMessage(ez[`list_issues_${t}`])
            let o = eO(a.query)
            if (null != o) return e.intl.formatMessage(ez[`list_issues_${t}WithVariant1`], { query: o })
            let i = eO(a.project)
            if (null != i) return e.intl.formatMessage(ez[`list_issues_${t}WithVariant2`], { target: i })
            let l = eO(a.team)
            if (null != l) return e.intl.formatMessage(ez[`list_issues_${t}WithVariant3`], { target: l })
            let s = eO(a.assignee) ?? eO(a.state)
            return null == s
              ? e.intl.formatMessage(ez[`list_issues_${t}`])
              : e.intl.formatMessage(ez[`list_issues_${t}WithVariant4`], { target: s })
          }),
          { active: (e) => s(e, "active"), completed: (e) => s(e, "completed") }),
        list_milestones: (0, W.lu)({
          getValue: (e) => eO(e.project),
          getMessages: () => (0, W.vP)(ez, "list_milestones", "WithVariant1"),
          maxPreviewLength: 40,
          valueName: "target",
        }),
        research: (0, W.lu)({
          getValue: (e) => eO(e.query),
          getMessages: () => (0, W.vP)(ez, "research", "WithVariant1"),
          maxPreviewLength: 40,
          valueName: "query",
        }),
        save_comment: (0, W.lu)({
          getValue: (e) => e$(e.issueId),
          getMessages: () => (0, W.vP)(ez, "save_comment", "WithVariant1"),
          maxPreviewLength: 120,
          valueName: "identifier",
        }),
        save_customer: (0, W.PM)({
          getItemName: (e) => eO(e.name),
          getMessages: () => (0, W.vP)(ez, "save_customer", "WithVariant1"),
          maxPreviewLength: 40,
        }),
        save_customer_need:
          ((c = (e, t) => {
            let a = e.toolArguments
            if (null == a) return e.intl.formatMessage(ez[`save_customer_need_${t}`])
            let o = e$(a.issue)
            if (null != o) return e.intl.formatMessage(ez[`save_customer_need_${t}WithVariant1`], { identifier: o })
            let i = eO(a.customer) ?? eO(a.project)
            return null == i
              ? e.intl.formatMessage(ez[`save_customer_need_${t}`])
              : e.intl.formatMessage(ez[`save_customer_need_${t}WithVariant2`], { itemName: i })
          }),
          { active: (e) => c(e, "active"), completed: (e) => c(e, "completed") }),
        save_initiative: (0, W.PM)({
          getItemName: (e) => eO(e.name),
          getMessages: () => (0, W.vP)(ez, "save_initiative", "WithVariant1"),
          maxPreviewLength: 40,
        }),
        save_issue:
          ((n = (e, t) => {
            let a = e.toolArguments
            if (null == a) return e.intl.formatMessage(ez[`save_issue_${t}`])
            let o = eO(a.title)
            if (null != o) return e.intl.formatMessage(ez[`save_issue_${t}WithVariant1`], { itemName: o })
            let i = e$(a.id)
            if (null != i) return e.intl.formatMessage(ez[`save_issue_${t}WithVariant2`], { identifier: i })
            let l = eO(a.project) ?? eO(a.team)
            return null == l
              ? e.intl.formatMessage(ez[`save_issue_${t}`])
              : e.intl.formatMessage(ez[`save_issue_${t}WithVariant3`], { target: l })
          }),
          { active: (e) => n(e, "active"), completed: (e) => n(e, "completed") }),
        save_milestone:
          ((r = (e, t) => {
            let a = e.toolArguments
            if (null == a) return e.intl.formatMessage(ez[`save_milestone_${t}`])
            let o = eO(a.name)
            if (null != o) return e.intl.formatMessage(ez[`save_milestone_${t}WithVariant1`], { itemName: o })
            let i = eO(a.project)
            return null == i
              ? e.intl.formatMessage(ez[`save_milestone_${t}`])
              : e.intl.formatMessage(ez[`save_milestone_${t}WithVariant2`], { target: i })
          }),
          { active: (e) => r(e, "active"), completed: (e) => r(e, "completed") }),
        save_project: (0, W.PM)({
          getItemName: (e) => eO(e.name),
          getMessages: () => (0, W.vP)(ez, "save_project", "WithVariant1"),
          maxPreviewLength: 40,
        }),
        search:
          ((d = (e, t) => {
            let a = e.toolArguments
            if (null == a) return e.intl.formatMessage(ez[`search_${t}`])
            let o = eO(a.query)
            if (null == o) return e.intl.formatMessage(ez[`search_${t}`])
            let i = eO(a.type)
            return null == i
              ? e.intl.formatMessage(ez[`search_${t}WithVariant2`], { query: o })
              : e.intl.formatMessage(ez[`search_${t}WithVariant1`], { query: o, target: i })
          }),
          { active: (e) => d(e, "active"), completed: (e) => d(e, "completed") }),
        search_documentation: (0, W.lu)({
          getValue: (e) => eO(e.query),
          getMessages: () => (0, W.vP)(ez, "search_documentation", "WithVariant1"),
          maxPreviewLength: 40,
          valueName: "query",
        }),
      },
      eI = (0, W.Ys)({ appRegistryKey: "linear", getMessages: () => ez, toolArgumentsSchema: eN, tools: eF })
    function eV(e) {
      switch (e) {
        case null:
          return { change: "clear", value: "" }
        case void 0:
          return { change: "unchanged", value: "" }
        default: {
          let t = eU(e)
          return null == t ? { change: "unchanged", value: "" } : { change: "set", value: t }
        }
      }
    }
    function eY(e) {
      switch (e) {
        case null:
          return { change: "clear", value: 0 }
        case void 0:
          return { change: "unchanged", value: 0 }
        default: {
          let t = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(e) ? `${e}T00:00:00` : e)
          return Number.isFinite(t) ? { change: "set", value: t } : { change: "unchanged", value: 0 }
        }
      }
    }
    function eU(e) {
      let t = (0, W.kF)({ maxLength: 80, value: e ?? void 0 })
      return null != t && eQ(t) ? t : void 0
    }
    function eO(e) {
      let t = (0, W.kF)({ maxLength: 40, value: e })
      return null != t && eQ(t) ? t : void 0
    }
    function e$(e) {
      return null != e && eQ(e) ? e : void 0
    }
    function eQ(e) {
      return !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(e)
    }
    let ez = (0, h.YK)({
        create_attachment_active: {
          id: "localConversation.mcpToolActivity.linear.create_attachment.active",
          defaultMessage: "Creating attachment",
        },
        create_attachment_completed: {
          id: "localConversation.mcpToolActivity.linear.create_attachment.completed",
          defaultMessage: "Created attachment",
        },
        create_document_active: {
          id: "localConversation.mcpToolActivity.linear.create_document.active",
          defaultMessage: "Creating document",
        },
        create_document_completed: {
          id: "localConversation.mcpToolActivity.linear.create_document.completed",
          defaultMessage: "Created document",
        },
        create_issue_label_active: {
          id: "localConversation.mcpToolActivity.linear.create_issue_label.active",
          defaultMessage: "Creating issue label",
        },
        create_issue_label_activeWithName: {
          id: "localConversation.mcpToolActivity.linear.create_issue_label.activeWithName",
          defaultMessage: 'Creating issue label "{itemName}"',
        },
        create_issue_label_completed: {
          id: "localConversation.mcpToolActivity.linear.create_issue_label.completed",
          defaultMessage: "Created issue label",
        },
        create_issue_label_completedWithName: {
          id: "localConversation.mcpToolActivity.linear.create_issue_label.completedWithName",
          defaultMessage: 'Created issue label "{itemName}"',
        },
        delete_attachment_active: {
          id: "localConversation.mcpToolActivity.linear.delete_attachment.active",
          defaultMessage: "Deleting attachment",
        },
        delete_attachment_completed: {
          id: "localConversation.mcpToolActivity.linear.delete_attachment.completed",
          defaultMessage: "Deleted attachment",
        },
        delete_comment_active: {
          id: "localConversation.mcpToolActivity.linear.delete_comment.active",
          defaultMessage: "Deleting comment",
        },
        delete_comment_completed: {
          id: "localConversation.mcpToolActivity.linear.delete_comment.completed",
          defaultMessage: "Deleted comment",
        },
        delete_customer_active: {
          id: "localConversation.mcpToolActivity.linear.delete_customer.active",
          defaultMessage: "Deleting customer",
        },
        delete_customer_completed: {
          id: "localConversation.mcpToolActivity.linear.delete_customer.completed",
          defaultMessage: "Deleted customer",
        },
        delete_customer_need_active: {
          id: "localConversation.mcpToolActivity.linear.delete_customer_need.active",
          defaultMessage: "Archiving customer need",
        },
        delete_customer_need_completed: {
          id: "localConversation.mcpToolActivity.linear.delete_customer_need.completed",
          defaultMessage: "Archived customer need",
        },
        delete_status_update_active: {
          id: "localConversation.mcpToolActivity.linear.delete_status_update.active",
          defaultMessage: "Deleting status update",
        },
        delete_status_update_completed: {
          id: "localConversation.mcpToolActivity.linear.delete_status_update.completed",
          defaultMessage: "Deleted status update",
        },
        extract_images_active: {
          id: "localConversation.mcpToolActivity.linear.extract_images.active",
          defaultMessage: "Extracting images",
        },
        extract_images_completed: {
          id: "localConversation.mcpToolActivity.linear.extract_images.completed",
          defaultMessage: "Extracted images",
        },
        fetch_active: {
          id: "localConversation.mcpToolActivity.linear.fetch.active",
          defaultMessage: "Fetching Linear record",
        },
        fetch_completed: {
          id: "localConversation.mcpToolActivity.linear.fetch.completed",
          defaultMessage: "Fetched Linear record",
        },
        get_attachment_active: {
          id: "localConversation.mcpToolActivity.linear.get_attachment.active",
          defaultMessage: "Getting attachment",
        },
        get_attachment_completed: {
          id: "localConversation.mcpToolActivity.linear.get_attachment.completed",
          defaultMessage: "Got attachment",
        },
        get_document_active: {
          id: "localConversation.mcpToolActivity.linear.get_document.active",
          defaultMessage: "Getting document",
        },
        get_document_activeWithIdentifier: {
          id: "localConversation.mcpToolActivity.linear.get_document.activeWithIdentifier",
          defaultMessage: 'Getting document "{identifier}"',
        },
        get_document_completed: {
          id: "localConversation.mcpToolActivity.linear.get_document.completed",
          defaultMessage: "Got document",
        },
        get_document_completedWithIdentifier: {
          id: "localConversation.mcpToolActivity.linear.get_document.completedWithIdentifier",
          defaultMessage: 'Got document "{identifier}"',
        },
        get_initiative_active: {
          id: "localConversation.mcpToolActivity.linear.get_initiative.active",
          defaultMessage: "Getting initiative",
        },
        get_initiative_activeWithName: {
          id: "localConversation.mcpToolActivity.linear.get_initiative.activeWithName",
          defaultMessage: 'Getting initiative "{itemName}"',
        },
        get_initiative_completed: {
          id: "localConversation.mcpToolActivity.linear.get_initiative.completed",
          defaultMessage: "Got initiative",
        },
        get_initiative_completedWithName: {
          id: "localConversation.mcpToolActivity.linear.get_initiative.completedWithName",
          defaultMessage: 'Got initiative "{itemName}"',
        },
        get_issue_active: {
          id: "localConversation.mcpToolActivity.linear.get_issue.active",
          defaultMessage: "Getting issue",
        },
        get_issue_completed: {
          id: "localConversation.mcpToolActivity.linear.get_issue.completed",
          defaultMessage: "Got issue",
        },
        get_issue_status_active: {
          id: "localConversation.mcpToolActivity.linear.get_issue_status.active",
          defaultMessage: "Getting issue status",
        },
        get_issue_status_completed: {
          id: "localConversation.mcpToolActivity.linear.get_issue_status.completed",
          defaultMessage: "Got issue status",
        },
        get_milestone_active: {
          id: "localConversation.mcpToolActivity.linear.get_milestone.active",
          defaultMessage: "Getting milestone",
        },
        get_milestone_activeWithName: {
          id: "localConversation.mcpToolActivity.linear.get_milestone.activeWithName",
          defaultMessage: 'Getting milestone "{itemName}"',
        },
        get_milestone_completed: {
          id: "localConversation.mcpToolActivity.linear.get_milestone.completed",
          defaultMessage: "Got milestone",
        },
        get_milestone_completedWithName: {
          id: "localConversation.mcpToolActivity.linear.get_milestone.completedWithName",
          defaultMessage: 'Got milestone "{itemName}"',
        },
        get_project_active: {
          id: "localConversation.mcpToolActivity.linear.get_project.active",
          defaultMessage: "Getting project",
        },
        get_project_completed: {
          id: "localConversation.mcpToolActivity.linear.get_project.completed",
          defaultMessage: "Got project",
        },
        get_status_updates_active: {
          id: "localConversation.mcpToolActivity.linear.get_status_updates.active",
          defaultMessage: "Getting status updates",
        },
        get_status_updates_completed: {
          id: "localConversation.mcpToolActivity.linear.get_status_updates.completed",
          defaultMessage: "Got status updates",
        },
        get_team_active: {
          id: "localConversation.mcpToolActivity.linear.get_team.active",
          defaultMessage: "Getting team",
        },
        get_team_activeWithName: {
          id: "localConversation.mcpToolActivity.linear.get_team.activeWithName",
          defaultMessage: 'Getting team "{itemName}"',
        },
        get_team_completed: {
          id: "localConversation.mcpToolActivity.linear.get_team.completed",
          defaultMessage: "Got team",
        },
        get_team_completedWithName: {
          id: "localConversation.mcpToolActivity.linear.get_team.completedWithName",
          defaultMessage: 'Got team "{itemName}"',
        },
        get_user_active: {
          id: "localConversation.mcpToolActivity.linear.get_user.active",
          defaultMessage: "Getting user",
        },
        get_user_activeWithName: {
          id: "localConversation.mcpToolActivity.linear.get_user.activeWithName",
          defaultMessage: 'Getting user "{itemName}"',
        },
        get_user_completed: {
          id: "localConversation.mcpToolActivity.linear.get_user.completed",
          defaultMessage: "Got user",
        },
        get_user_completedWithName: {
          id: "localConversation.mcpToolActivity.linear.get_user.completedWithName",
          defaultMessage: 'Got user "{itemName}"',
        },
        list_comments_active: {
          id: "localConversation.mcpToolActivity.linear.list_comments.active",
          defaultMessage: "Listing comments",
        },
        list_comments_completed: {
          id: "localConversation.mcpToolActivity.linear.list_comments.completed",
          defaultMessage: "Listed comments",
        },
        list_customers_active: {
          id: "localConversation.mcpToolActivity.linear.list_customers.active",
          defaultMessage: "Listing customers",
        },
        list_customers_completed: {
          id: "localConversation.mcpToolActivity.linear.list_customers.completed",
          defaultMessage: "Listed customers",
        },
        list_cycles_active: {
          id: "localConversation.mcpToolActivity.linear.list_cycles.active",
          defaultMessage: "Listing cycles",
        },
        list_cycles_completed: {
          id: "localConversation.mcpToolActivity.linear.list_cycles.completed",
          defaultMessage: "Listed cycles",
        },
        list_documents_active: {
          id: "localConversation.mcpToolActivity.linear.list_documents.active",
          defaultMessage: "Listing documents",
        },
        list_documents_completed: {
          id: "localConversation.mcpToolActivity.linear.list_documents.completed",
          defaultMessage: "Listed documents",
        },
        list_initiatives_active: {
          id: "localConversation.mcpToolActivity.linear.list_initiatives.active",
          defaultMessage: "Listing initiatives",
        },
        list_initiatives_completed: {
          id: "localConversation.mcpToolActivity.linear.list_initiatives.completed",
          defaultMessage: "Listed initiatives",
        },
        list_issue_labels_active: {
          id: "localConversation.mcpToolActivity.linear.list_issue_labels.active",
          defaultMessage: "Listing issue labels",
        },
        list_issue_labels_completed: {
          id: "localConversation.mcpToolActivity.linear.list_issue_labels.completed",
          defaultMessage: "Listed issue labels",
        },
        list_issue_statuses_active: {
          id: "localConversation.mcpToolActivity.linear.list_issue_statuses.active",
          defaultMessage: "Listing issue statuses",
        },
        list_issue_statuses_completed: {
          id: "localConversation.mcpToolActivity.linear.list_issue_statuses.completed",
          defaultMessage: "Listed issue statuses",
        },
        list_issues_active: {
          id: "localConversation.mcpToolActivity.linear.list_issues.active",
          defaultMessage: "Listing issues",
        },
        list_issues_completed: {
          id: "localConversation.mcpToolActivity.linear.list_issues.completed",
          defaultMessage: "Listed issues",
        },
        list_milestones_active: {
          id: "localConversation.mcpToolActivity.linear.list_milestones.active",
          defaultMessage: "Listing milestones",
        },
        list_milestones_completed: {
          id: "localConversation.mcpToolActivity.linear.list_milestones.completed",
          defaultMessage: "Listed milestones",
        },
        list_project_labels_active: {
          id: "localConversation.mcpToolActivity.linear.list_project_labels.active",
          defaultMessage: "Listing project labels",
        },
        list_project_labels_completed: {
          id: "localConversation.mcpToolActivity.linear.list_project_labels.completed",
          defaultMessage: "Listed project labels",
        },
        list_projects_active: {
          id: "localConversation.mcpToolActivity.linear.list_projects.active",
          defaultMessage: "Listing projects",
        },
        list_projects_completed: {
          id: "localConversation.mcpToolActivity.linear.list_projects.completed",
          defaultMessage: "Listed projects",
        },
        list_teams_active: {
          id: "localConversation.mcpToolActivity.linear.list_teams.active",
          defaultMessage: "Listing teams",
        },
        list_teams_completed: {
          id: "localConversation.mcpToolActivity.linear.list_teams.completed",
          defaultMessage: "Listed teams",
        },
        list_users_active: {
          id: "localConversation.mcpToolActivity.linear.list_users.active",
          defaultMessage: "Listing users",
        },
        list_users_completed: {
          id: "localConversation.mcpToolActivity.linear.list_users.completed",
          defaultMessage: "Listed users",
        },
        research_active: {
          id: "localConversation.mcpToolActivity.linear.research.active",
          defaultMessage: "Researching in Linear",
        },
        research_completed: {
          id: "localConversation.mcpToolActivity.linear.research.completed",
          defaultMessage: "Researched in Linear",
        },
        save_comment_active: {
          id: "localConversation.mcpToolActivity.linear.save_comment.active",
          defaultMessage: "Saving comment",
        },
        save_comment_completed: {
          id: "localConversation.mcpToolActivity.linear.save_comment.completed",
          defaultMessage: "Saved comment",
        },
        save_customer_active: {
          id: "localConversation.mcpToolActivity.linear.save_customer.active",
          defaultMessage: "Saving customer",
        },
        save_customer_completed: {
          id: "localConversation.mcpToolActivity.linear.save_customer.completed",
          defaultMessage: "Saved customer",
        },
        save_customer_need_active: {
          id: "localConversation.mcpToolActivity.linear.save_customer_need.active",
          defaultMessage: "Saving customer need",
        },
        save_customer_need_completed: {
          id: "localConversation.mcpToolActivity.linear.save_customer_need.completed",
          defaultMessage: "Saved customer need",
        },
        save_initiative_active: {
          id: "localConversation.mcpToolActivity.linear.save_initiative.active",
          defaultMessage: "Saving initiative",
        },
        save_initiative_completed: {
          id: "localConversation.mcpToolActivity.linear.save_initiative.completed",
          defaultMessage: "Saved initiative",
        },
        save_issue_active: {
          id: "localConversation.mcpToolActivity.linear.save_issue.active",
          defaultMessage: "Saving issue",
        },
        save_issue_completed: {
          id: "localConversation.mcpToolActivity.linear.save_issue.completed",
          defaultMessage: "Saved issue",
        },
        save_milestone_active: {
          id: "localConversation.mcpToolActivity.linear.save_milestone.active",
          defaultMessage: "Saving milestone",
        },
        save_milestone_completed: {
          id: "localConversation.mcpToolActivity.linear.save_milestone.completed",
          defaultMessage: "Saved milestone",
        },
        save_project_active: {
          id: "localConversation.mcpToolActivity.linear.save_project.active",
          defaultMessage: "Saving project",
        },
        save_project_completed: {
          id: "localConversation.mcpToolActivity.linear.save_project.completed",
          defaultMessage: "Saved project",
        },
        save_status_update_active: {
          id: "localConversation.mcpToolActivity.linear.save_status_update.active",
          defaultMessage: "Saving status update",
        },
        save_status_update_completed: {
          id: "localConversation.mcpToolActivity.linear.save_status_update.completed",
          defaultMessage: "Saved status update",
        },
        search_active: {
          id: "localConversation.mcpToolActivity.linear.search.active",
          defaultMessage: "Searching Linear",
        },
        search_completed: {
          id: "localConversation.mcpToolActivity.linear.search.completed",
          defaultMessage: "Searched Linear",
        },
        search_documentation_active: {
          id: "localConversation.mcpToolActivity.linear.search_documentation.active",
          defaultMessage: "Searching Linear docs",
        },
        search_documentation_completed: {
          id: "localConversation.mcpToolActivity.linear.search_documentation.completed",
          defaultMessage: "Searched Linear docs",
        },
        update_document_active: {
          id: "localConversation.mcpToolActivity.linear.update_document.active",
          defaultMessage: "Updating document",
        },
        update_document_completed: {
          id: "localConversation.mcpToolActivity.linear.update_document.completed",
          defaultMessage: "Updated document",
        },
        get_issue_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.get_issue.activeWithVariant1",
          defaultMessage: "Getting issue {identifier}",
        },
        get_issue_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.get_issue.completedWithVariant1",
          defaultMessage: "Got issue {identifier}",
        },
        get_project_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.get_project.activeWithVariant1",
          defaultMessage: 'Getting project "{itemName}"',
        },
        get_project_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.get_project.completedWithVariant1",
          defaultMessage: 'Got project "{itemName}"',
        },
        list_issues_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.list_issues.activeWithVariant1",
          defaultMessage: 'Listing issues matching "{query}"',
        },
        list_issues_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.list_issues.completedWithVariant1",
          defaultMessage: 'Listed issues matching "{query}"',
        },
        list_issues_activeWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.list_issues.activeWithVariant2",
          defaultMessage: 'Listing issues in "{target}"',
        },
        list_issues_completedWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.list_issues.completedWithVariant2",
          defaultMessage: 'Listed issues in "{target}"',
        },
        list_issues_activeWithVariant3: {
          id: "localConversation.mcpToolActivity.linear.list_issues.activeWithVariant3",
          defaultMessage: 'Listing issues for team "{target}"',
        },
        list_issues_completedWithVariant3: {
          id: "localConversation.mcpToolActivity.linear.list_issues.completedWithVariant3",
          defaultMessage: 'Listed issues for team "{target}"',
        },
        list_issues_activeWithVariant4: {
          id: "localConversation.mcpToolActivity.linear.list_issues.activeWithVariant4",
          defaultMessage: 'Listing issues for "{target}"',
        },
        list_issues_completedWithVariant4: {
          id: "localConversation.mcpToolActivity.linear.list_issues.completedWithVariant4",
          defaultMessage: 'Listed issues for "{target}"',
        },
        list_milestones_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.list_milestones.activeWithVariant1",
          defaultMessage: 'Listing milestones in "{target}"',
        },
        list_milestones_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.list_milestones.completedWithVariant1",
          defaultMessage: 'Listed milestones in "{target}"',
        },
        research_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.research.activeWithVariant1",
          defaultMessage: 'Researching in Linear "{query}"',
        },
        research_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.research.completedWithVariant1",
          defaultMessage: 'Researched in Linear "{query}"',
        },
        save_comment_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_comment.activeWithVariant1",
          defaultMessage: "Saving comment {identifier}",
        },
        save_comment_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_comment.completedWithVariant1",
          defaultMessage: "Saved comment {identifier}",
        },
        save_customer_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_customer.activeWithVariant1",
          defaultMessage: 'Saving customer "{itemName}"',
        },
        save_customer_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_customer.completedWithVariant1",
          defaultMessage: 'Saved customer "{itemName}"',
        },
        save_customer_need_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_customer_need.activeWithVariant1",
          defaultMessage: "Saving customer need {identifier}",
        },
        save_customer_need_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_customer_need.completedWithVariant1",
          defaultMessage: "Saved customer need {identifier}",
        },
        save_customer_need_activeWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.save_customer_need.activeWithVariant2",
          defaultMessage: 'Saving customer need "{itemName}"',
        },
        save_customer_need_completedWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.save_customer_need.completedWithVariant2",
          defaultMessage: 'Saved customer need "{itemName}"',
        },
        save_initiative_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_initiative.activeWithVariant1",
          defaultMessage: 'Saving initiative "{itemName}"',
        },
        save_initiative_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_initiative.completedWithVariant1",
          defaultMessage: 'Saved initiative "{itemName}"',
        },
        save_issue_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_issue.activeWithVariant1",
          defaultMessage: 'Saving issue "{itemName}"',
        },
        save_issue_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_issue.completedWithVariant1",
          defaultMessage: 'Saved issue "{itemName}"',
        },
        save_issue_activeWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.save_issue.activeWithVariant2",
          defaultMessage: "Saving issue {identifier}",
        },
        save_issue_completedWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.save_issue.completedWithVariant2",
          defaultMessage: "Saved issue {identifier}",
        },
        save_issue_activeWithVariant3: {
          id: "localConversation.mcpToolActivity.linear.save_issue.activeWithVariant3",
          defaultMessage: 'Saving issue "{target}"',
        },
        save_issue_completedWithVariant3: {
          id: "localConversation.mcpToolActivity.linear.save_issue.completedWithVariant3",
          defaultMessage: 'Saved issue "{target}"',
        },
        save_milestone_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_milestone.activeWithVariant1",
          defaultMessage: 'Saving milestone "{itemName}"',
        },
        save_milestone_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_milestone.completedWithVariant1",
          defaultMessage: 'Saved milestone "{itemName}"',
        },
        save_milestone_activeWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.save_milestone.activeWithVariant2",
          defaultMessage: 'Saving milestone in "{target}"',
        },
        save_milestone_completedWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.save_milestone.completedWithVariant2",
          defaultMessage: 'Saved milestone in "{target}"',
        },
        save_project_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_project.activeWithVariant1",
          defaultMessage: 'Saving project "{itemName}"',
        },
        save_project_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.save_project.completedWithVariant1",
          defaultMessage: 'Saved project "{itemName}"',
        },
        search_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.search.activeWithVariant1",
          defaultMessage: 'Searching Linear for {target} "{query}"',
        },
        search_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.search.completedWithVariant1",
          defaultMessage: 'Searched Linear for {target} "{query}"',
        },
        search_activeWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.search.activeWithVariant2",
          defaultMessage: 'Searching Linear "{query}"',
        },
        search_completedWithVariant2: {
          id: "localConversation.mcpToolActivity.linear.search.completedWithVariant2",
          defaultMessage: 'Searched Linear "{query}"',
        },
        search_documentation_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.search_documentation.activeWithVariant1",
          defaultMessage: 'Searching Linear docs "{query}"',
        },
        search_documentation_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.linear.search_documentation.completedWithVariant1",
          defaultMessage: 'Searched Linear docs "{query}"',
        },
        create_attachment_approval: {
          id: "localConversation.mcpToolApproval.linear.create_attachment.v2",
          defaultMessage:
            'Allow Linear to create{hasFilename, select, yes { attachment "{filename}"} other { an attachment}}?',
        },
        create_issue_label_approval: {
          id: "localConversation.mcpToolApproval.linear.create_issue_label.v2",
          defaultMessage:
            'Allow Linear to create{hasName, select, yes { issue label "{name}"} other { an issue label}}?',
        },
        delete_attachment_approval: {
          id: "localConversation.mcpToolApproval.linear.delete_attachment",
          defaultMessage: "Allow Linear to delete an attachment?",
        },
        delete_comment_approval: {
          id: "localConversation.mcpToolApproval.linear.delete_comment",
          defaultMessage: "Allow Linear to delete a comment?",
        },
        delete_customer_approval: {
          id: "localConversation.mcpToolApproval.linear.delete_customer",
          defaultMessage: "Allow Linear to delete a customer?",
        },
        delete_customer_need_approval: {
          id: "localConversation.mcpToolApproval.linear.delete_customer_need",
          defaultMessage: "Allow Linear to archive a customer need?",
        },
        delete_status_update_approval: {
          id: "localConversation.mcpToolApproval.linear.delete_status_update",
          defaultMessage:
            "Allow Linear to delete {type, select, project {a project status update} initiative {an initiative status update} other {a status update}}?",
        },
        save_comment_approval: {
          id: "localConversation.mcpToolApproval.linear.save_comment",
          defaultMessage:
            'Allow Linear to {action, select, create {add{hasBody, select, yes { comment "{body}"} other { a comment}}} reply {reply with{hasBody, select, yes { "{body}"} other { a comment}}} update {update{hasBody, select, yes { a comment to "{body}"} other { a comment}}} other {save a comment}}?',
        },
        save_customer_approval: {
          id: "localConversation.mcpToolApproval.linear.save_customer.v2",
          defaultMessage:
            'Allow Linear to {action, select, create {create} update {update} other {save}}{hasName, select, yes { customer "{name}"} other { a customer}}?',
        },
        save_customer_need_approval: {
          id: "localConversation.mcpToolApproval.linear.save_customer_need.v2",
          defaultMessage:
            'Allow Linear to {action, select, create {create} update {update} other {save}}{hasBody, select, yes { customer need "{body}"} other { a customer need}}{hasCustomer, select, yes { for "{customer}"} other {}}?',
        },
        save_initiative_approval: {
          id: "localConversation.mcpToolApproval.linear.save_initiative.v2",
          defaultMessage:
            'Allow Linear to {action, select, create {create} update {update} other {save}}{hasName, select, yes { initiative "{name}"} other { an initiative}}{targetDateChange, select, set { targeting {targetDate, date, medium}} clear { with no target date} other {}}?',
        },
        save_issue_approval: {
          id: "localConversation.mcpToolApproval.linear.save_issue.v2",
          defaultMessage:
            'Allow Linear to {action, select, create {create} update {update} other {save}}{hasTitle, select, yes { issue "{title}"} other { an issue}}{projectChange, select, set { in project "{project}"} clear { with no project} other {}}{assigneeChange, select, set { assigned to {assignee}} clear { with no assignee} other {}}?',
        },
        save_milestone_approval: {
          id: "localConversation.mcpToolApproval.linear.save_milestone.v2",
          defaultMessage:
            'Allow Linear to {action, select, create {create} update {update} other {save}}{hasName, select, yes { milestone "{name}"} other { a milestone}}{hasProject, select, yes { in project "{project}"} other {}}{targetDateChange, select, set { targeting {targetDate, date, medium}} clear { with no target date} other {}}?',
        },
        save_project_approval: {
          id: "localConversation.mcpToolApproval.linear.save_project.v2",
          defaultMessage:
            'Allow Linear to {action, select, create {create} update {update} other {save}}{hasName, select, yes { project "{name}"} other { a project}}{targetDateChange, select, set { targeting {targetDate, date, medium}} clear { with no target date} other {}}?',
        },
        save_status_update_approval: {
          id: "localConversation.mcpToolApproval.linear.save_status_update.v2",
          defaultMessage:
            'Allow Linear to {action, select, create {create} update {update} other {save}} {type, select, project {a project status update} initiative {an initiative status update} other {a status update}}{hasTarget, select, yes { for "{target}"} other {}}{hasBody, select, yes { saying "{body}"} other {}}?',
        },
      }),
      eH = f
        .YjP()
        .optional()
        .catch(void 0),
      eE = f
        .Ikc({
          plain_text: f
            .YjP()
            .optional()
            .catch(void 0),
          text: f
            .Ikc({ content: f.YjP() })
            .strip()
            .optional()
            .catch(void 0),
        })
        .strip(),
      eJ = f
        .Ikc({
          rich_text: f
            .YOg(eE)
            .optional()
            .catch(void 0),
          title: f
            .YOg(eE)
            .optional()
            .catch(void 0),
        })
        .strip(),
      eB = f
        .Ikc({
          name: f
            .YjP()
            .optional()
            .catch(void 0),
          properties: f
            .g1P(f.YjP(), f.KCZ([f.YjP(), f.aig(), f.YOg(f.YjP()), eJ, f.chJ()]))
            .optional()
            .catch(void 0),
          title: f
            .YjP()
            .optional()
            .catch(void 0),
        })
        .strip(),
      eK = f
        .Ikc({
          display_title: f
            .YjP()
            .optional()
            .catch(void 0),
          name: f
            .YjP()
            .optional()
            .catch(void 0),
          properties: eB.shape.properties,
          result: f.L5J().optional(),
          title: f
            .YjP()
            .optional()
            .catch(void 0),
        })
        .strip(),
      eZ = f.Ikc({ text: f.YjP(), type: f.euz("text") }).strip(),
      eX = f
        .Ikc({
          content: f
            .YOg(eZ)
            .optional()
            .catch(void 0),
          raw: f
            .Ikc({
              content: f
                .YOg(eZ)
                .optional()
                .catch(void 0),
            })
            .strip()
            .optional()
            .catch(void 0),
          type: f.euz("success"),
        })
        .strip(),
      e0 = f
        .Ikc({
          allow_deleting_content: f
            .zMY()
            .optional()
            .catch(void 0),
          command: f
            .k5n(["update_properties", "update_content", "replace_content", "apply_template", "update_verification"])
            .optional()
            .catch(void 0),
          cover: eH,
          data: f
            .Ikc({
              query: f
                .YjP()
                .trim()
                .min(1)
                .max(500)
                .optional()
                .catch(void 0),
            })
            .strip()
            .optional()
            .catch(void 0),
          description: eH,
          icon: eH,
          id: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          in_trash: f
            .zMY()
            .optional()
            .catch(void 0),
          is_inline: f
            .zMY()
            .optional()
            .catch(void 0),
          name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          new_str: eH,
          pages: f
            .IeY(Array.isArray)
            .optional()
            .catch(void 0),
          properties: eB.shape.properties,
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          statements: eH,
          title: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          verification_expiry_days: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          verification_status: f
            .k5n(["verified", "unverified"])
            .optional()
            .catch(void 0),
        })
        .strip(),
      e1 = {
        create_database: (0, W.PM)({
          getItemName: (e) => e7(e.title),
          getMessages: () => (0, W.vP)(e8, "create_database", "WithVariant1"),
          maxPreviewLength: 40,
        }),
        create_pages:
          ((p = (e, t) => {
            if (null == e.toolArguments) return e.intl.formatMessage(e8[`create_pages_${t}`])
            let a = e7(
              (function (e) {
                if (null != e)
                  for (let t of e) {
                    let e = e3(t)
                    if (null != e) return e
                  }
              })(e.toolArguments.pages),
            )
            if (null != a) return e.intl.formatMessage(e8[`create_pages_${t}WithVariant1`], { itemName: a })
            let o = e.toolArguments.pages?.length
            return null == o || 0 === o
              ? e.intl.formatMessage(e8[`create_pages_${t}`])
              : e.intl.formatMessage(e8[`create_pages_${t}WithVariant2`], { itemCount: o })
          }),
          { active: (e) => p(e, "active"), completed: (e) => p(e, "completed") }),
        create_view: (0, W.PM)({
          getItemName: (e) => e7(e.name),
          getMessages: () => (0, W.vP)(e8, "create_view", "WithVariant1"),
          maxPreviewLength: 40,
        }),
        fetch: (0, W._p)({
          getMessages: () => (0, W.vP)(e8, "fetch", "WithVariant1"),
          getValues: ({ toolArguments: e, toolResult: t, onReadPlainTextResult: a }) => {
            if (null == e) return null
            let o = e7(
              (function (e, t) {
                let a = e4((0, ef.O)(e))
                if (null != a) return a
                t?.()
                let o = eX.safeParse(e)
                if (o.success)
                  for (let { text: e } of [...(o.data.content ?? []), ...(o.data.raw?.content ?? [])])
                    try {
                      let t = e4(JSON.parse(e))
                      if (null != t) return t
                    } catch {
                      continue
                    }
              })(t, a) ??
                (function (e) {
                  if (!(null == e || e6(e))) {
                    if (!/^https?:\/\//i.test(e)) return e
                    try {
                      let t = new URL(e),
                        a = decodeURIComponent(
                          t.pathname
                            .split("/")
                            .filter((e) => e.length > 0)
                            .pop() ?? "",
                        )
                          .replace(/[-_][0-9a-f]{8,}$/i, "")
                          .replace(/[-_]+/g, " ")
                          .trim()
                      return a.length > 0 ? a : void 0
                    } catch {
                      return
                    }
                  }
                })(e.id),
            )
            return null == o ? null : { itemName: o }
          },
        }),
        get_users: (0, W.lu)({
          getMessages: () => (0, W.vP)(e8, "get_users", "WithQuery"),
          getValue: (e) => e.query,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        query_data_sources: (0, W.lu)({
          getValue: (e) => e7(e.data?.query),
          getMessages: () => (0, W.vP)(e8, "query_data_sources", "WithVariant1"),
          maxPreviewLength: 40,
          valueName: "query",
        }),
        query_meeting_notes: (0, W.lu)({
          getValue: (e) => e7(e.query),
          getMessages: () => (0, W.vP)(e8, "query_meeting_notes", "WithQuery"),
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search: (0, W.lu)({
          getValue: (e) => e7(e.query),
          getMessages: () => (0, W.vP)(e8, "search", "WithVariant1"),
          maxPreviewLength: 40,
          valueName: "query",
        }),
        update_data_source: (0, W.PM)({
          getItemName: (e) => e7(e.title),
          getMessages: () => (0, W.vP)(e8, "update_data_source", "WithTitle"),
          maxPreviewLength: 40,
          approval: function (e) {
            let t = e7(e.title),
              a = e7(e.description),
              o = e7(e.statements),
              i = "none"
            null != e.in_trash && (i = e.in_trash ? "move" : "restore")
            let l = "none"
            return (null != e.is_inline && (l = e.is_inline ? "inline" : "full_page"),
            null == t && null == a && null == o && "none" === i && "none" === l)
              ? { descriptor: e8.update_data_source_approval }
              : {
                  descriptor: e8.update_data_source_approvalWithContext,
                  values: {
                    ...(0, W.el)({ description: a, statements: o, title: t }),
                    inlineAction: l,
                    trashAction: i,
                  },
                }
          },
        }),
        update_page: (0, W.PM)({
          getItemName: (e) => e7(e3(e)),
          getMessages: () => (0, W.vP)(e8, "update_page", "WithTitle"),
          maxPreviewLength: 40,
          approval: function (e) {
            let t = e7(
                (function (e) {
                  if (null != e.title) return e.title
                  for (let t of Object.values(e.properties ?? {})) {
                    if (null == t || "object" != typeof t || Array.isArray(t) || null == t.title) continue
                    let e = t.title
                      .map((e) => e.plain_text ?? e.text?.content ?? "")
                      .join("")
                      .trim()
                    if (e.length > 0) return e
                  }
                })(e),
              ),
              a = e7(e.new_str),
              o = e7(e.cover),
              i = e7(e.icon),
              l = "none"
            null != o && (l = "none" === o.toLowerCase() ? "remove" : "set")
            let s = "none"
            null != i && (s = "none" === i.toLowerCase() ? "remove" : "set")
            let c = "none"
            return (null != e.allow_deleting_content && (c = e.allow_deleting_content ? "allow" : "deny"),
            null == e.command &&
              null == t &&
              null == a &&
              "none" === l &&
              "none" === s &&
              null == e.verification_status &&
              "none" === c)
              ? { descriptor: e8.update_page_approval }
              : {
                  descriptor: e8.update_page_approvalWithContext,
                  values: {
                    ...(0, W.el)({ newContent: a, newTitle: t }),
                    command: e.command ?? "unknown",
                    contentDeletionPermission: c,
                    cover: o ?? "",
                    coverAction: l,
                    hasVerificationExpiryDays:
                      "verified" === e.verification_status && null != e.verification_expiry_days ? "yes" : "no",
                    icon: i ?? "",
                    iconAction: s,
                    verificationExpiryDays: e.verification_expiry_days ?? 0,
                    verificationStatus: e.verification_status ?? "unknown",
                  },
                }
          },
        }),
        update_view: (0, W.PM)({
          getItemName: (e) => e7(e.name),
          getMessages: () => (0, W.vP)(e8, "update_view", "WithVariant1"),
          maxPreviewLength: 40,
        }),
      },
      e5 = (0, W.Ys)({ appRegistryKey: "notion", getMessages: () => e8, toolArgumentsSchema: e0, tools: e1 }),
      e2 = (0, W.mg)({ toolArgumentsSchema: e0, tools: e1 })
    function e7(e) {
      if (!(null == e || e6(e.trim()))) return (0, W.kF)({ maxLength: 40, value: e }) ?? void 0
    }
    function e4(e) {
      let t = eK.safeParse(e)
      if (!t.success) return
      let { display_title: a, name: o, result: i, title: l } = t.data,
        s = l ?? a ?? o ?? e3(t.data)
      if ("string" == typeof s) return s
      let c = eK.safeParse(i)
      if (!c.success) return
      let n = c.data.title ?? c.data.display_title ?? c.data.name ?? e3(c.data)
      return "string" == typeof n ? n : void 0
    }
    function e3(e) {
      let t = eB.safeParse(e)
      if (!t.success) return
      let { name: a, properties: o, title: i } = t.data
      for (let e of [i, a]) if (null != e && e.trim().length > 0) return e
      if (null != o)
        for (let e of ["Name", "Title", "name", "title"]) {
          let t = o[e]
          if ("string" == typeof t && t.trim().length > 0) return t
          if (null == t || "object" != typeof t || Array.isArray(t)) continue
          let a = (t.title ?? t.rich_text)
            ?.map((e) => e.plain_text ?? e.text?.content ?? "")
            .join("")
            .trim()
          if (null != a && a.length > 0) return a
        }
    }
    function e6(e) {
      return (
        /^collection:\/\/[0-9a-f-]+$/i.test(e) ||
        /^[0-9a-f]{32}$/i.test(e) ||
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(e)
      )
    }
    let e8 = (0, h.YK)({
        update_data_source_approval: {
          id: "localConversation.mcpToolApproval.notion.update_data_source.fallback",
          defaultMessage: "Allow Notion to update a data source?",
        },
        update_data_source_approvalWithContext: {
          id: "localConversation.mcpToolApproval.notion.update_data_source.context_v2",
          defaultMessage:
            'Allow Notion to update a data source{hasTitle, select, yes {, setting its title to "{title}"} other {}}{hasDescription, select, yes {, setting its description to "{description}"} other {}}{hasStatements, select, yes {, applying schema changes "{statements}"} other {}}{trashAction, select, move {, moving it to trash} restore {, restoring it from trash} other {}}{inlineAction, select, inline {, showing it inline} full_page {, showing it as a full page} other {}}?',
        },
        update_page_approval: {
          id: "localConversation.mcpToolApproval.notion.update_page.fallback",
          defaultMessage: "Allow Notion to update a page?",
        },
        update_page_approvalWithContext: {
          id: "localConversation.mcpToolApproval.notion.update_page.context",
          defaultMessage:
            'Allow Notion to update a page{command, select, update_properties { by changing its properties} update_content { by editing its content} replace_content { by replacing all of its content} apply_template { by applying a template} update_verification { by changing its verification} other {}}{hasNewContent, select, yes { with "{newContent}"} other {}}{hasNewTitle, select, yes {, setting its title to "{newTitle}"} other {}}{verificationStatus, select, verified {, marking it verified{hasVerificationExpiryDays, select, yes { for {verificationExpiryDays, plural, one {# day} other {# days}}} other {}}} unverified {, marking it unverified} other {}}{coverAction, select, remove {, removing its cover} set {, setting its cover to "{cover}"} other {}}{iconAction, select, remove {, removing its icon} set {, setting its icon to "{icon}"} other {}}{contentDeletionPermission, select, allow {, allowing child pages and databases to be deleted} deny {, keeping child pages and databases from being deleted} other {}}?',
        },
        create_attachment_active: {
          id: "localConversation.mcpToolActivity.notion.create_attachment.active",
          defaultMessage: "Creating attachment",
        },
        create_attachment_completed: {
          id: "localConversation.mcpToolActivity.notion.create_attachment.completed",
          defaultMessage: "Created attachment",
        },
        create_comment_active: {
          id: "localConversation.mcpToolActivity.notion.create_comment.active",
          defaultMessage: "Creating comment",
        },
        create_comment_completed: {
          id: "localConversation.mcpToolActivity.notion.create_comment.completed",
          defaultMessage: "Created comment",
        },
        create_database_active: {
          id: "localConversation.mcpToolActivity.notion.create_database.active",
          defaultMessage: "Creating database",
        },
        create_database_completed: {
          id: "localConversation.mcpToolActivity.notion.create_database.completed",
          defaultMessage: "Created database",
        },
        create_pages_active: {
          id: "localConversation.mcpToolActivity.notion.create_pages.active",
          defaultMessage: "Creating pages",
        },
        create_pages_completed: {
          id: "localConversation.mcpToolActivity.notion.create_pages.completed",
          defaultMessage: "Created pages",
        },
        create_view_active: {
          id: "localConversation.mcpToolActivity.notion.create_view.active",
          defaultMessage: "Creating view",
        },
        create_view_completed: {
          id: "localConversation.mcpToolActivity.notion.create_view.completed",
          defaultMessage: "Created view",
        },
        download_attachment_active: {
          id: "localConversation.mcpToolActivity.notion.download_attachment.active",
          defaultMessage: "Downloading attachment",
        },
        download_attachment_completed: {
          id: "localConversation.mcpToolActivity.notion.download_attachment.completed",
          defaultMessage: "Downloaded attachment",
        },
        duplicate_page_active: {
          id: "localConversation.mcpToolActivity.notion.duplicate_page.active",
          defaultMessage: "Duplicating page",
        },
        duplicate_page_completed: {
          id: "localConversation.mcpToolActivity.notion.duplicate_page.completed",
          defaultMessage: "Duplicated page",
        },
        fetch_active: { id: "localConversation.mcpToolActivity.notion.fetch.active", defaultMessage: "Fetching page" },
        fetch_completed: {
          id: "localConversation.mcpToolActivity.notion.fetch.completed",
          defaultMessage: "Fetched page",
        },
        get_comments_active: {
          id: "localConversation.mcpToolActivity.notion.get_comments.active",
          defaultMessage: "Getting comments",
        },
        get_comments_completed: {
          id: "localConversation.mcpToolActivity.notion.get_comments.completed",
          defaultMessage: "Got comments",
        },
        get_teams_active: {
          id: "localConversation.mcpToolActivity.notion.get_teams.active",
          defaultMessage: "Getting teams",
        },
        get_teams_completed: {
          id: "localConversation.mcpToolActivity.notion.get_teams.completed",
          defaultMessage: "Got teams",
        },
        get_users_active: {
          id: "localConversation.mcpToolActivity.notion.get_users.active",
          defaultMessage: "Getting users",
        },
        get_users_activeWithQuery: {
          id: "localConversation.mcpToolActivity.notion.get_users.activeWithQuery",
          defaultMessage: 'Getting users "{query}"',
        },
        get_users_completed: {
          id: "localConversation.mcpToolActivity.notion.get_users.completed",
          defaultMessage: "Got users",
        },
        get_users_completedWithQuery: {
          id: "localConversation.mcpToolActivity.notion.get_users.completedWithQuery",
          defaultMessage: 'Got users "{query}"',
        },
        move_pages_active: {
          id: "localConversation.mcpToolActivity.notion.move_pages.active",
          defaultMessage: "Moving pages",
        },
        move_pages_completed: {
          id: "localConversation.mcpToolActivity.notion.move_pages.completed",
          defaultMessage: "Moved pages",
        },
        query_data_sources_active: {
          id: "localConversation.mcpToolActivity.notion.query_data_sources.active",
          defaultMessage: "Querying data sources",
        },
        query_data_sources_completed: {
          id: "localConversation.mcpToolActivity.notion.query_data_sources.completed",
          defaultMessage: "Queried data sources",
        },
        query_database_view_active: {
          id: "localConversation.mcpToolActivity.notion.query_database_view.active",
          defaultMessage: "Querying database view",
        },
        query_database_view_completed: {
          id: "localConversation.mcpToolActivity.notion.query_database_view.completed",
          defaultMessage: "Queried database view",
        },
        query_meeting_notes_active: {
          id: "localConversation.mcpToolActivity.notion.query_meeting_notes.active",
          defaultMessage: "Querying meeting notes",
        },
        query_meeting_notes_activeWithQuery: {
          id: "localConversation.mcpToolActivity.notion.query_meeting_notes.activeWithQuery",
          defaultMessage: 'Querying meeting notes "{query}"',
        },
        query_meeting_notes_completed: {
          id: "localConversation.mcpToolActivity.notion.query_meeting_notes.completed",
          defaultMessage: "Queried meeting notes",
        },
        query_meeting_notes_completedWithQuery: {
          id: "localConversation.mcpToolActivity.notion.query_meeting_notes.completedWithQuery",
          defaultMessage: 'Queried meeting notes "{query}"',
        },
        search_active: {
          id: "localConversation.mcpToolActivity.notion.search.active",
          defaultMessage: "Searching Notion",
        },
        search_completed: {
          id: "localConversation.mcpToolActivity.notion.search.completed",
          defaultMessage: "Searched Notion",
        },
        update_data_source_active: {
          id: "localConversation.mcpToolActivity.notion.update_data_source.active",
          defaultMessage: "Updating data source",
        },
        update_data_source_activeWithTitle: {
          id: "localConversation.mcpToolActivity.notion.update_data_source.activeWithTitle",
          defaultMessage: 'Updating data source "{itemName}"',
        },
        update_data_source_completed: {
          id: "localConversation.mcpToolActivity.notion.update_data_source.completed",
          defaultMessage: "Updated data source",
        },
        update_data_source_completedWithTitle: {
          id: "localConversation.mcpToolActivity.notion.update_data_source.completedWithTitle",
          defaultMessage: 'Updated data source "{itemName}"',
        },
        update_page_active: {
          id: "localConversation.mcpToolActivity.notion.update_page.active",
          defaultMessage: "Updating page",
        },
        update_page_activeWithTitle: {
          id: "localConversation.mcpToolActivity.notion.update_page.activeWithTitle",
          defaultMessage: 'Updating page "{itemName}"',
        },
        update_page_completed: {
          id: "localConversation.mcpToolActivity.notion.update_page.completed",
          defaultMessage: "Updated page",
        },
        update_page_completedWithTitle: {
          id: "localConversation.mcpToolActivity.notion.update_page.completedWithTitle",
          defaultMessage: 'Updated page "{itemName}"',
        },
        update_view_active: {
          id: "localConversation.mcpToolActivity.notion.update_view.active",
          defaultMessage: "Updating view",
        },
        update_view_completed: {
          id: "localConversation.mcpToolActivity.notion.update_view.completed",
          defaultMessage: "Updated view",
        },
        create_database_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.create_database.activeWithVariant1",
          defaultMessage: 'Creating database "{itemName}"',
        },
        create_database_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.create_database.completedWithVariant1",
          defaultMessage: 'Created database "{itemName}"',
        },
        create_pages_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.create_pages.activeWithVariant1",
          defaultMessage: 'Creating pages "{itemName}"',
        },
        create_pages_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.create_pages.completedWithVariant1",
          defaultMessage: 'Created pages "{itemName}"',
        },
        create_pages_activeWithVariant2: {
          id: "localConversation.mcpToolActivity.notion.create_pages.activeWithVariant2",
          defaultMessage: "Creating {itemCount, plural, one {a page} other {{itemCount, number} pages}}",
        },
        create_pages_completedWithVariant2: {
          id: "localConversation.mcpToolActivity.notion.create_pages.completedWithVariant2",
          defaultMessage: "Created {itemCount, plural, one {a page} other {{itemCount, number} pages}}",
        },
        create_view_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.create_view.activeWithVariant1",
          defaultMessage: 'Creating view "{itemName}"',
        },
        create_view_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.create_view.completedWithVariant1",
          defaultMessage: 'Created view "{itemName}"',
        },
        fetch_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.fetch.activeWithVariant1",
          defaultMessage: 'Fetching page "{itemName}"',
        },
        fetch_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.fetch.completedWithVariant1",
          defaultMessage: 'Fetched page "{itemName}"',
        },
        query_data_sources_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.query_data_sources.activeWithVariant1",
          defaultMessage: 'Querying data sources "{query}"',
        },
        query_data_sources_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.query_data_sources.completedWithVariant1",
          defaultMessage: 'Queried data sources "{query}"',
        },
        search_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.search.activeWithVariant1",
          defaultMessage: 'Searching Notion "{query}"',
        },
        search_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.search.completedWithVariant1",
          defaultMessage: 'Searched Notion "{query}"',
        },
        update_view_activeWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.update_view.activeWithVariant1",
          defaultMessage: 'Updating view "{itemName}"',
        },
        update_view_completedWithVariant1: {
          id: "localConversation.mcpToolActivity.notion.update_view.completedWithVariant1",
          defaultMessage: 'Updated view "{itemName}"',
        },
      }),
      e9 = (0, W.Ys)({
        appRegistryKey: "sites",
        getMessages: () => te,
        toolArgumentsSchema: f.Ikc({}).strip(),
        tools: {},
      }),
      te = (0, h.YK)({
        create_project_active: {
          id: "localConversation.mcpToolActivity.sites.create_project.active",
          defaultMessage: "Creating Sites project",
        },
        create_project_completed: {
          id: "localConversation.mcpToolActivity.sites.create_project.completed",
          defaultMessage: "Created Sites project",
        },
        create_project_version_active: {
          id: "localConversation.mcpToolActivity.sites.create_project_version.active",
          defaultMessage: "Saving Sites version",
        },
        create_project_version_completed: {
          id: "localConversation.mcpToolActivity.sites.create_project_version.completed",
          defaultMessage: "Saved Sites version",
        },
        create_site_active: {
          id: "localConversation.mcpToolActivity.sites.create_site.active",
          defaultMessage: "Creating site",
        },
        create_site_completed: {
          id: "localConversation.mcpToolActivity.sites.create_site.completed",
          defaultMessage: "Created site",
        },
        create_source_repository_write_credential_active: {
          id: "localConversation.mcpToolActivity.sites.create_source_repository_write_credential.active",
          defaultMessage: "Creating source repository credential",
        },
        create_source_repository_write_credential_completed: {
          id: "localConversation.mcpToolActivity.sites.create_source_repository_write_credential.completed",
          defaultMessage: "Created source repository credential",
        },
        deploy_private_site_version_active: {
          id: "localConversation.mcpToolActivity.sites.deploy_private_site_version.active",
          defaultMessage: "Deploying private site version",
        },
        deploy_private_site_version_completed: {
          id: "localConversation.mcpToolActivity.sites.deploy_private_site_version.completed",
          defaultMessage: "Deployed private site version",
        },
        deploy_project_version_active: {
          id: "localConversation.mcpToolActivity.sites.deploy_project_version.active",
          defaultMessage: "Deploying Sites version",
        },
        deploy_project_version_completed: {
          id: "localConversation.mcpToolActivity.sites.deploy_project_version.completed",
          defaultMessage: "Deployed Sites version",
        },
        deploy_site_version_active: {
          id: "localConversation.mcpToolActivity.sites.deploy_site_version.active",
          defaultMessage: "Deploying site version",
        },
        deploy_site_version_completed: {
          id: "localConversation.mcpToolActivity.sites.deploy_site_version.completed",
          defaultMessage: "Deployed site version",
        },
        execute_database_update_active: {
          id: "localConversation.mcpToolActivity.sites.execute_database_update.active",
          defaultMessage: "Updating site data",
        },
        execute_database_update_completed: {
          id: "localConversation.mcpToolActivity.sites.execute_database_update.completed",
          defaultMessage: "Updated site data",
        },
        generate_siwc_bypass_token_active: {
          id: "localConversation.mcpToolActivity.sites.generate_siwc_bypass_token.active",
          defaultMessage: "Generating sign-in bypass token",
        },
        generate_siwc_bypass_token_completed: {
          id: "localConversation.mcpToolActivity.sites.generate_siwc_bypass_token.completed",
          defaultMessage: "Generated sign-in bypass token",
        },
        get_deployment_status_active: {
          id: "localConversation.mcpToolActivity.sites.get_deployment_status.active",
          defaultMessage: "Getting deployment status",
        },
        get_deployment_status_completed: {
          id: "localConversation.mcpToolActivity.sites.get_deployment_status.completed",
          defaultMessage: "Got deployment status",
        },
        get_environment_active: {
          id: "localConversation.mcpToolActivity.sites.get_environment.active",
          defaultMessage: "Getting Sites environment",
        },
        get_environment_completed: {
          id: "localConversation.mcpToolActivity.sites.get_environment.completed",
          defaultMessage: "Got Sites environment",
        },
        get_environment_variables_active: {
          id: "localConversation.mcpToolActivity.sites.get_environment_variables.active",
          defaultMessage: "Getting environment variables",
        },
        get_environment_variables_completed: {
          id: "localConversation.mcpToolActivity.sites.get_environment_variables.completed",
          defaultMessage: "Got environment variables",
        },
        get_project_active: {
          id: "localConversation.mcpToolActivity.sites.get_project.active",
          defaultMessage: "Getting Sites project",
        },
        get_project_completed: {
          id: "localConversation.mcpToolActivity.sites.get_project.completed",
          defaultMessage: "Got Sites project",
        },
        get_project_deployment_active: {
          id: "localConversation.mcpToolActivity.sites.get_project_deployment.active",
          defaultMessage: "Getting Sites deployment",
        },
        get_project_deployment_completed: {
          id: "localConversation.mcpToolActivity.sites.get_project_deployment.completed",
          defaultMessage: "Got Sites deployment",
        },
        get_project_version_active: {
          id: "localConversation.mcpToolActivity.sites.get_project_version.active",
          defaultMessage: "Getting Sites version",
        },
        get_project_version_completed: {
          id: "localConversation.mcpToolActivity.sites.get_project_version.completed",
          defaultMessage: "Got Sites version",
        },
        get_site_active: {
          id: "localConversation.mcpToolActivity.sites.get_site.active",
          defaultMessage: "Getting site",
        },
        get_site_completed: {
          id: "localConversation.mcpToolActivity.sites.get_site.completed",
          defaultMessage: "Got site",
        },
        get_site_version_active: {
          id: "localConversation.mcpToolActivity.sites.get_site_version.active",
          defaultMessage: "Getting site version",
        },
        get_site_version_completed: {
          id: "localConversation.mcpToolActivity.sites.get_site_version.completed",
          defaultMessage: "Got site version",
        },
        get_site_worker_logs_active: {
          id: "localConversation.mcpToolActivity.sites.get_site_worker_logs.active",
          defaultMessage: "Getting site worker logs",
        },
        get_site_worker_logs_completed: {
          id: "localConversation.mcpToolActivity.sites.get_site_worker_logs.completed",
          defaultMessage: "Got site worker logs",
        },
        list_access_groups_active: {
          id: "localConversation.mcpToolActivity.sites.list_access_groups.active",
          defaultMessage: "Listing access groups",
        },
        list_access_groups_completed: {
          id: "localConversation.mcpToolActivity.sites.list_access_groups.completed",
          defaultMessage: "Listed access groups",
        },
        list_available_access_groups_active: {
          id: "localConversation.mcpToolActivity.sites.list_available_access_groups.active",
          defaultMessage: "Listing access groups",
        },
        list_available_access_groups_completed: {
          id: "localConversation.mcpToolActivity.sites.list_available_access_groups.completed",
          defaultMessage: "Listed access groups",
        },
        list_projects_active: {
          id: "localConversation.mcpToolActivity.sites.list_projects.active",
          defaultMessage: "Listing Sites projects",
        },
        list_projects_completed: {
          id: "localConversation.mcpToolActivity.sites.list_projects.completed",
          defaultMessage: "Listed Sites projects",
        },
        list_site_versions_active: {
          id: "localConversation.mcpToolActivity.sites.list_site_versions.active",
          defaultMessage: "Listing site versions",
        },
        list_site_versions_completed: {
          id: "localConversation.mcpToolActivity.sites.list_site_versions.completed",
          defaultMessage: "Listed site versions",
        },
        list_sites_active: {
          id: "localConversation.mcpToolActivity.sites.list_sites.active",
          defaultMessage: "Listing sites",
        },
        list_sites_completed: {
          id: "localConversation.mcpToolActivity.sites.list_sites.completed",
          defaultMessage: "Listed sites",
        },
        prepare_database_update_active: {
          id: "localConversation.mcpToolActivity.sites.prepare_database_update.active",
          defaultMessage: "Preparing site data update",
        },
        prepare_database_update_completed: {
          id: "localConversation.mcpToolActivity.sites.prepare_database_update.completed",
          defaultMessage: "Prepared site data update",
        },
        read_database_overview_active: {
          id: "localConversation.mcpToolActivity.sites.read_database_overview.active",
          defaultMessage: "Checking site data",
        },
        read_database_overview_completed: {
          id: "localConversation.mcpToolActivity.sites.read_database_overview.completed",
          defaultMessage: "Checked site data",
        },
        read_database_table_rows_active: {
          id: "localConversation.mcpToolActivity.sites.read_database_table_rows.active",
          defaultMessage: "Reading site data",
        },
        read_database_table_rows_completed: {
          id: "localConversation.mcpToolActivity.sites.read_database_table_rows.completed",
          defaultMessage: "Read site data",
        },
        execute_database_delete_active: {
          id: "localConversation.mcpToolActivity.sites.execute_database_delete.active",
          defaultMessage: "Deleting site data",
        },
        execute_database_delete_completed: {
          id: "localConversation.mcpToolActivity.sites.execute_database_delete.completed",
          defaultMessage: "Deleted site data",
        },
        execute_database_insert_active: {
          id: "localConversation.mcpToolActivity.sites.execute_database_insert.active",
          defaultMessage: "Adding site data",
        },
        execute_database_insert_completed: {
          id: "localConversation.mcpToolActivity.sites.execute_database_insert.completed",
          defaultMessage: "Added site data",
        },
        prepare_database_delete_active: {
          id: "localConversation.mcpToolActivity.sites.prepare_database_delete.active",
          defaultMessage: "Preparing to delete site data",
        },
        prepare_database_delete_completed: {
          id: "localConversation.mcpToolActivity.sites.prepare_database_delete.completed",
          defaultMessage: "Prepared to delete site data",
        },
        prepare_database_insert_active: {
          id: "localConversation.mcpToolActivity.sites.prepare_database_insert.active",
          defaultMessage: "Preparing to add site data",
        },
        prepare_database_insert_completed: {
          id: "localConversation.mcpToolActivity.sites.prepare_database_insert.completed",
          defaultMessage: "Prepared to add site data",
        },
        save_site_version_active: {
          id: "localConversation.mcpToolActivity.sites.save_site_version.active",
          defaultMessage: "Saving site version",
        },
        save_site_version_completed: {
          id: "localConversation.mcpToolActivity.sites.save_site_version.completed",
          defaultMessage: "Saved site version",
        },
        update_access_active: {
          id: "localConversation.mcpToolActivity.sites.update_access.active",
          defaultMessage: "Updating Sites access",
        },
        update_access_completed: {
          id: "localConversation.mcpToolActivity.sites.update_access.completed",
          defaultMessage: "Updated Sites access",
        },
        update_environment_active: {
          id: "localConversation.mcpToolActivity.sites.update_environment.active",
          defaultMessage: "Updating Sites environment",
        },
        update_environment_completed: {
          id: "localConversation.mcpToolActivity.sites.update_environment.completed",
          defaultMessage: "Updated Sites environment",
        },
        update_environment_variables_active: {
          id: "localConversation.mcpToolActivity.sites.update_environment_variables.active",
          defaultMessage: "Updating environment variables",
        },
        update_environment_variables_completed: {
          id: "localConversation.mcpToolActivity.sites.update_environment_variables.completed",
          defaultMessage: "Updated environment variables",
        },
        update_site_access_active: {
          id: "localConversation.mcpToolActivity.sites.update_site_access.active",
          defaultMessage: "Updating site access",
        },
        update_site_access_completed: {
          id: "localConversation.mcpToolActivity.sites.update_site_access.completed",
          defaultMessage: "Updated site access",
        },
        update_site_metadata_active: {
          id: "localConversation.mcpToolActivity.sites.update_site_metadata.active",
          defaultMessage: "Updating site metadata",
        },
        update_site_metadata_completed: {
          id: "localConversation.mcpToolActivity.sites.update_site_metadata.completed",
          defaultMessage: "Updated site metadata",
        },
      }),
      tt = f
        .KCZ([
          f.YjP().trim().min(1).max(5e3),
          f
            .Ikc({
              markdown_text: f
                .YjP()
                .trim()
                .min(1)
                .max(5e3)
                .optional()
                .catch(void 0),
              text: f
                .YjP()
                .trim()
                .min(1)
                .max(5e3)
                .optional()
                .catch(void 0),
            })
            .strip()
            .transform(({ markdown_text: e, text: t }) => e ?? t),
        ])
        .optional()
        .catch(void 0),
      ta = f
        .Ikc({
          channel_name: f
            .YjP()
            .trim()
            .min(1)
            .max(80)
            .optional()
            .catch(void 0),
          content_types: f
            .YjP()
            .trim()
            .min(1)
            .max(64)
            .optional()
            .catch(void 0),
          conversation_name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          emoji: f
            .YjP()
            .trim()
            .min(1)
            .max(100)
            .optional()
            .catch(void 0),
          filename: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          initial_comment: f
            .YjP()
            .trim()
            .min(1)
            .max(5e3)
            .optional()
            .catch(void 0),
          is_private: f
            .zMY()
            .optional()
            .catch(void 0),
          limit: f
            .aig()
            .int()
            .positive()
            .optional()
            .catch(void 0),
          message: tt,
          post_at: f
            .aig()
            .int()
            .nonnegative()
            .optional()
            .catch(void 0),
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          source_file: f
            .Ikc({
              file_name: f
                .YjP()
                .trim()
                .min(1)
                .max(200)
                .optional()
                .catch(void 0),
            })
            .strip()
            .optional()
            .catch(void 0),
          title: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          user_id: f
            .YjP()
            .trim()
            .min(1)
            .max(32)
            .optional()
            .catch(void 0),
        })
        .loose(),
      to = f.Ikc({ text: f.YjP(), type: f.euz("text") }).loose(),
      ti = f
        .Ikc({
          content: f
            .YOg(to)
            .optional()
            .catch(void 0),
          raw: f
            .Ikc({
              content: f
                .YOg(to)
                .optional()
                .catch(void 0),
            })
            .loose()
            .optional()
            .catch(void 0),
          type: f.euz("success"),
        })
        .loose(),
      tl = {
        add_reaction: (0, W.Jw)(
          () => ({ active: tm.add_reaction_active, completed: tm.add_reaction_completed }),
          (e) =>
            tr({ fallback: tm.add_reaction_approval, value: e.emoji, withItemName: tm.add_reaction_approvalWithEmoji }),
        ),
        complete_file_upload: (0, W.Jw)(
          () => ({ active: tm.complete_file_upload_active, completed: tm.complete_file_upload_completed }),
          function (e) {
            let t = tn(e.filename ?? e.title ?? e.source_file?.file_name)
            if (null == t) return { descriptor: tm.complete_file_upload_approval }
            let a = tn(e.initial_comment)
            return null == a
              ? { descriptor: tm.complete_file_upload_approvalWithItemName, values: { itemName: t } }
              : {
                  descriptor: tm.complete_file_upload_approvalWithItemNameAndComment,
                  values: { initialComment: a, itemName: t },
                }
          },
        ),
        create_canvas: (0, W.PM)({
          getItemName: (e) => e.title,
          getMessages: () => (0, W.vP)(tm, "create_canvas", "WithContext"),
          maxPreviewLength: 36,
          approval: (e) =>
            tr({
              fallback: tm.create_canvas_approval,
              value: e.title,
              withItemName: tm.create_canvas_approvalWithItemName,
            }),
        }),
        create_conversation: (0, W.Jw)(
          () => ({ active: tm.create_conversation_active, completed: tm.create_conversation_completed }),
          function (e) {
            return tr({
              fallback: tm.create_conversation_approval,
              value: e.channel_name,
              withItemName:
                !0 === e.is_private
                  ? tm.create_conversation_approvalWithPrivateChannel
                  : tm.create_conversation_approvalWithPublicChannel,
            })
          },
        ),
        delete_message: (0, W.Jw)(
          () => ({ active: tm.delete_message_active, completed: tm.delete_message_completed }),
          () => ({ descriptor: tm.delete_message_approval }),
        ),
        edit_message: (0, W.Jw)(
          () => ({ active: tm.edit_message_active, completed: tm.edit_message_completed }),
          (e) =>
            tr({
              fallback: tm.edit_message_approval,
              value: e.message,
              withItemName: tm.edit_message_approvalWithMessage,
            }),
        ),
        get_file_upload_url: (0, W.Jw)(
          () => ({ active: tm.get_file_upload_url_active, completed: tm.get_file_upload_url_completed }),
          (e) =>
            tr({
              fallback: tm.get_file_upload_url_approval,
              value: e.filename,
              withItemName: tm.get_file_upload_url_approvalWithItemName,
            }),
        ),
        invite_to_conversation: (0, W.Jw)(
          () => ({ active: tm.invite_to_conversation_active, completed: tm.invite_to_conversation_completed }),
          () => ({ descriptor: tm.invite_to_conversation_approval }),
        ),
        join_conversation: (0, W.Jw)(
          () => ({ active: tm.join_conversation_active, completed: tm.join_conversation_completed }),
          () => ({ descriptor: tm.join_conversation_approval }),
        ),
        leave_conversation: (0, W.Jw)(
          () => ({ active: tm.leave_conversation_active, completed: tm.leave_conversation_completed }),
          () => ({ descriptor: tm.leave_conversation_approval }),
        ),
        read_channel: (0, W.v9)({
          getMessages: () => ({
            completedCount: tm.read_channel_completedCount,
            withoutContext: { active: tm.read_channel_active, completed: tm.read_channel_completed },
            withContext: { active: tm.read_channel_activeWithContext, completed: tm.read_channel_completedWithContext },
          }),
          preferredKeys: ["messages"],
        }),
        read_thread: (0, W.v9)({
          getMessages: () => ({
            completedCount: tm.read_thread_completedCount,
            withoutContext: { active: tm.read_thread_active, completed: tm.read_thread_completed },
            withContext: { active: tm.read_thread_activeWithContext, completed: tm.read_thread_completedWithContext },
          }),
          preferredKeys: ["replies", "messages"],
        }),
        read_user_profile:
          ((_ = () => ({
            withoutContext: { active: tm.read_user_profile_active, completed: tm.read_user_profile_completed },
            withContext: {
              active: tm.read_user_profile_activeWithContext,
              completed: tm.read_user_profile_completedWithContext,
            },
          })),
          (0, W._p)({
            getMessages: _,
            getValues: ({ toolArguments: e }) => (null == e || null != e.user_id ? null : {}),
          })),
        remove_reaction: (0, W.Jw)(
          () => ({ active: tm.remove_reaction_active, completed: tm.remove_reaction_completed }),
          (e) =>
            tr({
              fallback: tm.remove_reaction_approval,
              value: e.emoji,
              withItemName: tm.remove_reaction_approvalWithEmoji,
            }),
        ),
        schedule_message: (0, W.PM)({
          getItemName: (e) => e.message,
          getMessages: () => (0, W.vP)(tm, "schedule_message", "WithContext"),
          maxPreviewLength: 36,
          approval: function (e) {
            let t = tn(e.message)
            return null == t || null == e.post_at
              ? { descriptor: tm.schedule_message_approval }
              : {
                  descriptor: tm.schedule_message_approvalWithTime,
                  values: { itemName: t, scheduledTime: 1e3 * e.post_at },
                }
          },
        }),
        search_channels: td({
          getMessages: () => (0, W.vP)(tm, "search_channels", "WithContext"),
          getTarget: () => "channels",
        }),
        search_public: td({ getMessages: () => (0, W.vP)(tm, "search_public", "WithContext"), getTarget: tp }),
        search_public_and_private: td({
          getMessages: () => (0, W.vP)(tm, "search_public", "WithContext"),
          getTarget: tp,
        }),
        search_users: td({ getMessages: () => (0, W.vP)(tm, "search_users", "WithContext"), getTarget: () => "users" }),
        send_message: (0, W.PM)({
          getItemName: (e) => e.message,
          getMessages: () => (0, W.vP)(tm, "send_message", "WithContext"),
          maxPreviewLength: 36,
          approval: function (e) {
            let t = tn(e.message)
            if (null == t) return { descriptor: tm.send_message_approval }
            let a = tn(e.conversation_name)
            return null == a
              ? { descriptor: tm.send_message_approvalWithItemName, values: { itemName: t } }
              : { descriptor: tm.send_message_approvalWithConversation, values: { conversationName: a, itemName: t } }
          },
        }),
        send_message_draft: (0, W.PM)({
          getItemName: (e) => e.message,
          getMessages: () => (0, W.vP)(tm, "send_message_draft", "WithContext"),
          maxPreviewLength: 36,
          approval: (e) =>
            tr({
              fallback: tm.send_message_draft_approval,
              value: e.message,
              withItemName: tm.send_message_draft_approvalWithItemName,
            }),
        }),
        update_canvas: (0, W.Jw)(
          () => ({ active: tm.update_canvas_active, completed: tm.update_canvas_completed }),
          () => ({ descriptor: tm.update_canvas_approval }),
        ),
      },
      ts = (0, W.Ys)({ appRegistryKey: "slack", getMessages: () => tm, toolArgumentsSchema: ta, tools: tl }),
      tc = (0, W.mg)({ toolArgumentsSchema: ta, tools: tl })
    function tn(e) {
      return (0, W.kF)({ maxLength: 36, value: e })
    }
    function tr({ fallback: e, value: t, withItemName: a }) {
      let o = tn(t)
      return null == o ? { descriptor: e } : { descriptor: a, values: { itemName: o } }
    }
    function td({ getMessages: e, getTarget: t }) {
      return (0, W._p)({
        getMessages: e,
        getValues: ({ toolArguments: e, toolResult: a, onReadPlainTextResult: o }) => {
          if (null == e) return null
          let i = (function ({ query: e, toolResult: t, onReadPlainTextResult: a }) {
            if (null == e) return null
            let o = /<@[UW][A-Z0-9]+>/.test(e)
                ? (function (e, t) {
                    t?.()
                    let a = ti.safeParse(e),
                      o = new Map()
                    if (!a.success) return o
                    for (let e of [...(a.data.content ?? []), ...(a.data.raw?.content ?? [])])
                      for (let t of e.text.matchAll(/From:\s*([^\n(]+?)\s*\(ID:\s*([UW][A-Z0-9]+)\)/g))
                        o.set(t[2], t[1].trim())
                    return o
                  })(t, a)
                : null,
              i = !1,
              l = e
                .replace(/\b(from|in|to):<@([UW][A-Z0-9]+)(?:\|([^>]+))?>/g, (e, t, a, l) => {
                  let s = null != l ? `@${l}` : o?.get(a)
                  return null == s ? ((i = !0), `${t}:${a}`) : `${t}:${s}`
                })
                .replace(/<@([UW][A-Z0-9]+)(?:\|([^>]+))?>/g, (e, t, a) => {
                  if (null != a) return `@${a}`
                  let l = o?.get(t)
                  return null == l ? ((i = !0), t) : l
                })
                .replace(/"([^"]+)"/g, "$1")
            return i ? null : (0, W.kF)({ maxLength: 36, value: l })
          })({ query: e.query, toolResult: a, onReadPlainTextResult: o })
          return null == i ? null : { query: i, target: t(e) }
        },
      })
    }
    function tp({ content_types: e }) {
      let t =
        e
          ?.split(",")
          .map((e) => e.trim().toLowerCase())
          .filter((e) => e.length > 0) ?? []
      return 1 === t.length && "files" === t[0]
        ? "files"
        : 2 === t.length && t.includes("files") && t.includes("messages")
          ? "messagesAndFiles"
          : "messages"
    }
    let tm = (0, h.YK)({
        add_reaction_approval: {
          id: "localConversation.mcpToolApproval.slack.add_reaction.fallback",
          defaultMessage: "Allow Slack to add a reaction?",
        },
        add_reaction_approvalWithEmoji: {
          id: "localConversation.mcpToolApproval.slack.add_reaction.emoji",
          defaultMessage: "Allow Slack to add the :{itemName}: reaction?",
        },
        complete_file_upload_approval: {
          id: "localConversation.mcpToolApproval.slack.complete_file_upload.fallback",
          defaultMessage: "Allow Slack to complete a file upload?",
        },
        complete_file_upload_approvalWithItemName: {
          id: "localConversation.mcpToolApproval.slack.complete_file_upload.itemName",
          defaultMessage: 'Allow Slack to upload "{itemName}"?',
        },
        complete_file_upload_approvalWithItemNameAndComment: {
          id: "localConversation.mcpToolApproval.slack.complete_file_upload.itemNameAndComment",
          defaultMessage: 'Allow Slack to upload "{itemName}" with the comment "{initialComment}"?',
        },
        create_canvas_approval: {
          id: "localConversation.mcpToolApproval.slack.create_canvas.fallback",
          defaultMessage: "Allow Slack to create a canvas?",
        },
        create_canvas_approvalWithItemName: {
          id: "localConversation.mcpToolApproval.slack.create_canvas.itemName",
          defaultMessage: 'Allow Slack to create canvas "{itemName}"?',
        },
        create_conversation_approval: {
          id: "localConversation.mcpToolApproval.slack.create_conversation.fallback",
          defaultMessage: "Allow Slack to create a conversation?",
        },
        create_conversation_approvalWithPrivateChannel: {
          id: "localConversation.mcpToolApproval.slack.create_conversation.privateChannel",
          defaultMessage: "Allow Slack to create the private channel #{itemName}?",
        },
        create_conversation_approvalWithPublicChannel: {
          id: "localConversation.mcpToolApproval.slack.create_conversation.publicChannel",
          defaultMessage: "Allow Slack to create the public channel #{itemName}?",
        },
        delete_message_approval: {
          id: "localConversation.mcpToolApproval.slack.delete_message.fallback",
          defaultMessage: "Allow Slack to delete a message?",
        },
        edit_message_approval: {
          id: "localConversation.mcpToolApproval.slack.edit_message.fallback",
          defaultMessage: "Allow Slack to edit a message?",
        },
        edit_message_approvalWithMessage: {
          id: "localConversation.mcpToolApproval.slack.edit_message.message",
          defaultMessage: 'Allow Slack to edit a message to "{itemName}"?',
        },
        get_file_upload_url_approval: {
          id: "localConversation.mcpToolApproval.slack.get_file_upload_url.fallback",
          defaultMessage: "Allow Slack to prepare a file for upload?",
        },
        get_file_upload_url_approvalWithItemName: {
          id: "localConversation.mcpToolApproval.slack.get_file_upload_url.itemName",
          defaultMessage: 'Allow Slack to prepare "{itemName}" for upload?',
        },
        invite_to_conversation_approval: {
          id: "localConversation.mcpToolApproval.slack.invite_to_conversation.fallback",
          defaultMessage: "Allow Slack to invite people to a conversation?",
        },
        join_conversation_approval: {
          id: "localConversation.mcpToolApproval.slack.join_conversation.fallback",
          defaultMessage: "Allow Slack to join a conversation?",
        },
        leave_conversation_approval: {
          id: "localConversation.mcpToolApproval.slack.leave_conversation.fallback",
          defaultMessage: "Allow Slack to leave a conversation?",
        },
        remove_reaction_approval: {
          id: "localConversation.mcpToolApproval.slack.remove_reaction.fallback",
          defaultMessage: "Allow Slack to remove a reaction?",
        },
        remove_reaction_approvalWithEmoji: {
          id: "localConversation.mcpToolApproval.slack.remove_reaction.emoji",
          defaultMessage: "Allow Slack to remove the :{itemName}: reaction?",
        },
        schedule_message_approval: {
          id: "localConversation.mcpToolApproval.slack.schedule_message.fallback",
          defaultMessage: "Allow Slack to schedule a message?",
        },
        schedule_message_approvalWithTime: {
          id: "localConversation.mcpToolApproval.slack.schedule_message.itemNameAndTime",
          defaultMessage:
            'Allow Slack to schedule "{itemName}" for {scheduledTime, date, medium} at {scheduledTime, time, short}?',
        },
        send_message_approval: {
          id: "localConversation.mcpToolApproval.slack.send_message.fallback",
          defaultMessage: "Allow Slack to send a message?",
        },
        send_message_approvalWithItemName: {
          id: "localConversation.mcpToolApproval.slack.send_message.itemName",
          defaultMessage: 'Allow Slack to send message "{itemName}"?',
        },
        send_message_approvalWithConversation: {
          id: "localConversation.mcpToolApproval.slack.send_message.itemNameAndConversation",
          defaultMessage: 'Allow Slack to send "{itemName}" to {conversationName}?',
        },
        send_message_draft_approval: {
          id: "localConversation.mcpToolApproval.slack.send_message_draft.fallback",
          defaultMessage: "Allow Slack to create a message draft?",
        },
        send_message_draft_approvalWithItemName: {
          id: "localConversation.mcpToolApproval.slack.send_message_draft.itemName",
          defaultMessage: 'Allow Slack to create message draft "{itemName}"?',
        },
        update_canvas_approval: {
          id: "localConversation.mcpToolApproval.slack.update_canvas.fallback",
          defaultMessage: "Allow Slack to update a canvas?",
        },
        add_reaction_active: {
          id: "localConversation.mcpToolActivity.slack.add_reaction.active",
          defaultMessage: "Adding reaction",
        },
        add_reaction_completed: {
          id: "localConversation.mcpToolActivity.slack.add_reaction.completed",
          defaultMessage: "Added reaction",
        },
        complete_file_upload_active: {
          id: "localConversation.mcpToolActivity.slack.complete_file_upload.active",
          defaultMessage: "Completing file upload",
        },
        complete_file_upload_completed: {
          id: "localConversation.mcpToolActivity.slack.complete_file_upload.completed",
          defaultMessage: "Completed file upload",
        },
        create_canvas_active: {
          id: "localConversation.mcpToolActivity.slack.create_canvas.active",
          defaultMessage: "Creating canvas",
        },
        create_canvas_completed: {
          id: "localConversation.mcpToolActivity.slack.create_canvas.completed",
          defaultMessage: "Created canvas",
        },
        create_canvas_activeWithContext: {
          id: "localConversation.mcpToolActivity.slack.create_canvas.activeWithContext",
          defaultMessage: 'Creating canvas "{itemName}"',
        },
        create_canvas_completedWithContext: {
          id: "localConversation.mcpToolActivity.slack.create_canvas.completedWithContext",
          defaultMessage: 'Created canvas "{itemName}"',
        },
        create_conversation_active: {
          id: "localConversation.mcpToolActivity.slack.create_conversation.active",
          defaultMessage: "Creating conversation",
        },
        create_conversation_completed: {
          id: "localConversation.mcpToolActivity.slack.create_conversation.completed",
          defaultMessage: "Created conversation",
        },
        create_reminder_active: {
          id: "localConversation.mcpToolActivity.slack.create_reminder.active",
          defaultMessage: "Creating reminder",
        },
        create_reminder_completed: {
          id: "localConversation.mcpToolActivity.slack.create_reminder.completed",
          defaultMessage: "Created reminder",
        },
        delete_message_active: {
          id: "localConversation.mcpToolActivity.slack.delete_message.active",
          defaultMessage: "Deleting message",
        },
        delete_message_completed: {
          id: "localConversation.mcpToolActivity.slack.delete_message.completed",
          defaultMessage: "Deleted message",
        },
        edit_message_active: {
          id: "localConversation.mcpToolActivity.slack.edit_message.active",
          defaultMessage: "Editing message",
        },
        edit_message_completed: {
          id: "localConversation.mcpToolActivity.slack.edit_message.completed",
          defaultMessage: "Edited message",
        },
        get_file_upload_url_active: {
          id: "localConversation.mcpToolActivity.slack.get_file_upload_url.active",
          defaultMessage: "Getting file upload URL",
        },
        get_file_upload_url_completed: {
          id: "localConversation.mcpToolActivity.slack.get_file_upload_url.completed",
          defaultMessage: "Got file upload URL",
        },
        get_reactions_active: {
          id: "localConversation.mcpToolActivity.slack.get_reactions.active",
          defaultMessage: "Getting reactions",
        },
        get_reactions_completed: {
          id: "localConversation.mcpToolActivity.slack.get_reactions.completed",
          defaultMessage: "Got reactions",
        },
        invite_to_conversation_active: {
          id: "localConversation.mcpToolActivity.slack.invite_to_conversation.active",
          defaultMessage: "Inviting people to conversation",
        },
        invite_to_conversation_completed: {
          id: "localConversation.mcpToolActivity.slack.invite_to_conversation.completed",
          defaultMessage: "Invited people to conversation",
        },
        join_conversation_active: {
          id: "localConversation.mcpToolActivity.slack.join_conversation.active",
          defaultMessage: "Joining conversation",
        },
        join_conversation_completed: {
          id: "localConversation.mcpToolActivity.slack.join_conversation.completed",
          defaultMessage: "Joined conversation",
        },
        leave_conversation_active: {
          id: "localConversation.mcpToolActivity.slack.leave_conversation.active",
          defaultMessage: "Leaving conversation",
        },
        leave_conversation_completed: {
          id: "localConversation.mcpToolActivity.slack.leave_conversation.completed",
          defaultMessage: "Left conversation",
        },
        list_channel_members_active: {
          id: "localConversation.mcpToolActivity.slack.list_channel_members.active",
          defaultMessage: "Listing channel members",
        },
        list_channel_members_completed: {
          id: "localConversation.mcpToolActivity.slack.list_channel_members.completed",
          defaultMessage: "Listed channel members",
        },
        list_starred_items_active: {
          id: "localConversation.mcpToolActivity.slack.list_starred_items.active",
          defaultMessage: "Listing starred items",
        },
        list_starred_items_completed: {
          id: "localConversation.mcpToolActivity.slack.list_starred_items.completed",
          defaultMessage: "Listed starred items",
        },
        list_user_conversations_active: {
          id: "localConversation.mcpToolActivity.slack.list_user_conversations.active",
          defaultMessage: "Listing conversations",
        },
        list_user_conversations_completed: {
          id: "localConversation.mcpToolActivity.slack.list_user_conversations.completed",
          defaultMessage: "Listed conversations",
        },
        list_user_groups_active: {
          id: "localConversation.mcpToolActivity.slack.list_user_groups.active",
          defaultMessage: "Listing user groups",
        },
        list_user_groups_completed: {
          id: "localConversation.mcpToolActivity.slack.list_user_groups.completed",
          defaultMessage: "Listed user groups",
        },
        list_workspaces_active: {
          id: "localConversation.mcpToolActivity.slack.list_workspaces.active",
          defaultMessage: "Listing workspaces",
        },
        list_workspaces_completed: {
          id: "localConversation.mcpToolActivity.slack.list_workspaces.completed",
          defaultMessage: "Listed workspaces",
        },
        read_canvas_active: {
          id: "localConversation.mcpToolActivity.slack.read_canvas.active",
          defaultMessage: "Reading canvas",
        },
        read_canvas_completed: {
          id: "localConversation.mcpToolActivity.slack.read_canvas.completed",
          defaultMessage: "Read canvas",
        },
        read_channel_active: {
          id: "localConversation.mcpToolActivity.slack.read_channel.active",
          defaultMessage: "Reading channel",
        },
        read_channel_completed: {
          id: "localConversation.mcpToolActivity.slack.read_channel.completed",
          defaultMessage: "Read channel",
        },
        read_channel_activeWithContext: {
          id: "codex.mcpTool.slack.readMessages.active",
          defaultMessage: "Reading messages",
        },
        read_channel_completedWithContext: {
          id: "codex.mcpTool.slack.readMessages.completed",
          defaultMessage: "Read messages",
        },
        read_channel_completedCount: {
          id: "codex.mcpTool.slack.readMessages.completedCount",
          defaultMessage: "Read {count, plural, one {a message} other {{count, number} messages}}",
        },
        read_file_active: {
          id: "localConversation.mcpToolActivity.slack.read_file.active",
          defaultMessage: "Reading file",
        },
        read_file_completed: {
          id: "localConversation.mcpToolActivity.slack.read_file.completed",
          defaultMessage: "Read file",
        },
        read_thread_active: {
          id: "localConversation.mcpToolActivity.slack.read_thread.active",
          defaultMessage: "Reading thread",
        },
        read_thread_completed: {
          id: "localConversation.mcpToolActivity.slack.read_thread.completed",
          defaultMessage: "Read thread",
        },
        read_thread_activeWithContext: {
          id: "codex.mcpTool.slack.readThreadReplies.active",
          defaultMessage: "Reading thread replies",
        },
        read_thread_completedWithContext: {
          id: "codex.mcpTool.slack.readThreadReplies.completed",
          defaultMessage: "Read thread replies",
        },
        read_thread_completedCount: {
          id: "codex.mcpTool.slack.readThreadReplies.completedCount",
          defaultMessage: "Read {count, plural, one {a thread reply} other {{count, number} thread replies}}",
        },
        read_user_profile_active: {
          id: "localConversation.mcpToolActivity.slack.read_user_profile.active",
          defaultMessage: "Reading user profile",
        },
        read_user_profile_completed: {
          id: "localConversation.mcpToolActivity.slack.read_user_profile.completed",
          defaultMessage: "Read user profile",
        },
        read_user_profile_activeWithContext: {
          id: "codex.mcpTool.slack.readYourProfile.active",
          defaultMessage: "Reading your profile",
        },
        read_user_profile_completedWithContext: {
          id: "codex.mcpTool.slack.readYourProfile.completed",
          defaultMessage: "Read your profile",
        },
        remove_reaction_active: {
          id: "localConversation.mcpToolActivity.slack.remove_reaction.active",
          defaultMessage: "Removing reaction",
        },
        remove_reaction_completed: {
          id: "localConversation.mcpToolActivity.slack.remove_reaction.completed",
          defaultMessage: "Removed reaction",
        },
        schedule_message_active: {
          id: "localConversation.mcpToolActivity.slack.schedule_message.active",
          defaultMessage: "Scheduling message",
        },
        schedule_message_completed: {
          id: "localConversation.mcpToolActivity.slack.schedule_message.completed",
          defaultMessage: "Scheduled message",
        },
        schedule_message_activeWithContext: {
          id: "localConversation.mcpToolActivity.slack.schedule_message.activeWithContext",
          defaultMessage: 'Scheduling message "{itemName}"',
        },
        schedule_message_completedWithContext: {
          id: "localConversation.mcpToolActivity.slack.schedule_message.completedWithContext",
          defaultMessage: 'Scheduled message "{itemName}"',
        },
        search_channels_active: {
          id: "localConversation.mcpToolActivity.slack.search_channels.active",
          defaultMessage: "Searching channels",
        },
        search_channels_completed: {
          id: "localConversation.mcpToolActivity.slack.search_channels.completed",
          defaultMessage: "Searched channels",
        },
        search_channels_activeWithContext: {
          id: "localConversation.mcpToolActivity.slack.search_channels.activeWithContext",
          defaultMessage: 'Searching channels "{query}"',
        },
        search_channels_completedWithContext: {
          id: "localConversation.mcpToolActivity.slack.search_channels.completedWithContext",
          defaultMessage: 'Searched channels "{query}"',
        },
        search_emojis_active: {
          id: "localConversation.mcpToolActivity.slack.search_emojis.active",
          defaultMessage: "Searching emojis",
        },
        search_emojis_completed: {
          id: "localConversation.mcpToolActivity.slack.search_emojis.completed",
          defaultMessage: "Searched emojis",
        },
        search_public_active: {
          id: "localConversation.mcpToolActivity.slack.search_public.active",
          defaultMessage: "Searching messages",
        },
        search_public_completed: {
          id: "localConversation.mcpToolActivity.slack.search_public.completed",
          defaultMessage: "Searched messages",
        },
        search_public_activeWithContext: {
          id: "localConversation.mcpToolActivity.slack.search_public.activeWithContext",
          defaultMessage:
            'Searching {target, select, files {files} messagesAndFiles {messages and files} other {messages}} "{query}"',
        },
        search_public_completedWithContext: {
          id: "localConversation.mcpToolActivity.slack.search_public.completedWithContext",
          defaultMessage:
            'Searched {target, select, files {files} messagesAndFiles {messages and files} other {messages}} "{query}"',
        },
        search_users_active: {
          id: "localConversation.mcpToolActivity.slack.search_users.active",
          defaultMessage: "Searching users",
        },
        search_users_completed: {
          id: "localConversation.mcpToolActivity.slack.search_users.completed",
          defaultMessage: "Searched users",
        },
        search_users_activeWithContext: {
          id: "localConversation.mcpToolActivity.slack.search_users.activeWithContext",
          defaultMessage: 'Searching users "{query}"',
        },
        search_users_completedWithContext: {
          id: "localConversation.mcpToolActivity.slack.search_users.completedWithContext",
          defaultMessage: 'Searched users "{query}"',
        },
        send_message_active: {
          id: "localConversation.mcpToolActivity.slack.send_message.active",
          defaultMessage: "Sending message",
        },
        send_message_completed: {
          id: "localConversation.mcpToolActivity.slack.send_message.completed",
          defaultMessage: "Sent message",
        },
        send_message_activeWithContext: {
          id: "localConversation.mcpToolActivity.slack.send_message.activeWithContext",
          defaultMessage: 'Sending message "{itemName}"',
        },
        send_message_completedWithContext: {
          id: "localConversation.mcpToolActivity.slack.send_message.completedWithContext",
          defaultMessage: 'Sent message "{itemName}"',
        },
        send_message_draft_active: {
          id: "localConversation.mcpToolActivity.slack.send_message_draft.active",
          defaultMessage: "Creating message draft",
        },
        send_message_draft_completed: {
          id: "localConversation.mcpToolActivity.slack.send_message_draft.completed",
          defaultMessage: "Created message draft",
        },
        send_message_draft_activeWithContext: {
          id: "localConversation.mcpToolActivity.slack.send_message_draft.activeWithContext",
          defaultMessage: 'Creating message draft "{itemName}"',
        },
        send_message_draft_completedWithContext: {
          id: "localConversation.mcpToolActivity.slack.send_message_draft.completedWithContext",
          defaultMessage: 'Created message draft "{itemName}"',
        },
        update_canvas_active: {
          id: "localConversation.mcpToolActivity.slack.update_canvas.active",
          defaultMessage: "Updating canvas",
        },
        update_canvas_completed: {
          id: "localConversation.mcpToolActivity.slack.update_canvas.completed",
          defaultMessage: "Updated canvas",
        },
        update_user_profile_active: {
          id: "localConversation.mcpToolActivity.slack.update_user_profile.active",
          defaultMessage: "Updating user profile",
        },
        update_user_profile_completed: {
          id: "localConversation.mcpToolActivity.slack.update_user_profile.completed",
          defaultMessage: "Updated user profile",
        },
      }),
      t_ = f
        .Ikc({
          deployment: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          deployment_id: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          deployment_url: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          deploymentId: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          deploymentUrl: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          domain: f
            .YjP()
            .trim()
            .min(1)
            .max(253)
            .optional()
            .catch(void 0),
          idOrName: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          project: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          project_id: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          project_name: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          projectId: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          projectName: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          query: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
          team: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          team_id: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          team_slug: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          teamId: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          teamSlug: f
            .YjP()
            .trim()
            .min(1)
            .max(200)
            .optional()
            .catch(void 0),
          url: f
            .YjP()
            .trim()
            .min(1)
            .max(500)
            .optional()
            .catch(void 0),
        })
        .strip(),
      tv = {
        check_domain_availability_and_price: (0, W.PM)({
          getItemName: ({ domain: e }) => tC(e),
          getMessages: () => (0, W.vP)(tA, "check_domain_availability_and_price", "WithContext"),
          maxPreviewLength: 40,
        }),
        deploy_to_vercel: (0, W.PM)({
          getItemName: tg,
          getMessages: () => (0, W.vP)(tA, "deploy_to_vercel", "WithContext"),
          maxPreviewLength: 40,
        }),
        get_access_to_vercel_url: (0, W.PM)({
          getItemName: tf,
          getMessages: () => (0, W.vP)(tA, "get_access_to_vercel_url", "WithContext"),
          maxPreviewLength: 40,
        }),
        get_deployment: (0, W.PM)({
          getItemName: tf,
          getMessages: () => (0, W.vP)(tA, "get_deployment", "WithContext"),
          maxPreviewLength: 40,
        }),
        get_deployment_build_logs: (0, W._p)({
          getMessages: () => (0, W.vP)(tA, "get_deployment_build_logs", "WithTarget"),
          getValues: ({ toolArguments: e }) => {
            var t
            let a
            if (null == e) return null
            let o = tf(e),
              i =
                tg(e) ??
                ((a = (null != (t = o) ? (tM(t) ?? t.trim()) : "").match(/^(.*)-git-[^-]+-[^.]+\.vercel\.app$/i)),
                ty(a?.[1])) ??
                (0, W.kF)({ maxLength: 40, value: o })
            return null == i ? null : { target: i }
          },
        }),
        get_project: (0, W.PM)({
          getItemName: tg,
          getMessages: () => (0, W.vP)(tA, "get_project", "WithContext"),
          maxPreviewLength: 40,
        }),
        list_deployments:
          ((m = (e, t) => {
            let a = e.toolArguments
            if (null != a) {
              let o = (0, W.kF)({ maxLength: 40, value: tg(a) })
              if (null != o)
                return "active" === t
                  ? e.intl.formatMessage(tA.list_deployments_activeWithProject, { target: o })
                  : e.intl.formatMessage(tA.list_deployments_completedWithProject, { target: o })
              let i = (0, W.kF)({ maxLength: 40, value: th(a) })
              if (null != i)
                return "active" === t
                  ? e.intl.formatMessage(tA.list_deployments_activeWithTeam, { target: i })
                  : e.intl.formatMessage(tA.list_deployments_completedWithTeam, { target: i })
            }
            return "active" === t
              ? e.intl.formatMessage(tA.list_deployments_active)
              : e.intl.formatMessage(tA.list_deployments_completed)
          }),
          { active: (e) => m(e, "active"), completed: (e) => m(e, "completed") }),
        list_projects: (0, W.lu)({
          getMessages: () => (0, W.vP)(tA, "list_projects", "WithTeam"),
          getValue: th,
          maxPreviewLength: 40,
          valueName: "target",
        }),
        list_teams: (0, W.lu)({
          getMessages: () => (0, W.vP)(tA, "list_teams", "WithQuery"),
          getValue: ({ query: e }) => e,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        search_vercel_documentation: (0, W.lu)({
          getMessages: () => (0, W.vP)(tA, "search_vercel_documentation", "WithQuery"),
          getValue: ({ query: e }) => e,
          maxPreviewLength: 40,
          valueName: "query",
        }),
        web_fetch_vercel_url: (0, W.PM)({
          getItemName: tf,
          getMessages: () => (0, W.vP)(tA, "web_fetch_vercel_url", "WithContext"),
          maxPreviewLength: 40,
        }),
      },
      tu = (0, W.Ys)({ appRegistryKey: "vercel", getMessages: () => tA, toolArgumentsSchema: t_, tools: tv })
    function tg({ idOrName: e, name: t, project: a, project_id: o, project_name: i, projectId: l, projectName: s }) {
      return ty(i ?? s ?? a ?? e ?? t ?? o ?? l)
    }
    function th({ team: e, team_id: t, team_slug: a, teamId: o, teamSlug: i }) {
      return ty(e ?? a ?? i ?? t ?? o)
    }
    function tf({ deployment: e, deployment_id: t, deployment_url: a, deploymentId: o, deploymentUrl: i, url: l }) {
      let s = a ?? i ?? l ?? e ?? t ?? o
      if (null != s) return tM(s) ?? tC(s) ?? ty(s)
    }
    function tC(e) {
      if (null == e) return
      let t = tM(e) ?? e.trim()
      if (!(0 === t.length || t.includes("/")) && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(t)) return t.toLowerCase()
    }
    function ty(e) {
      if (null == e) return
      let t = e.trim()
      if (!(
        0 === t.length ||
        /^(dpl|prj|team)_[a-z0-9]{6,}$/i.test(t) ||
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(t)
      ))
        return t
    }
    function tM(e) {
      if (/^https?:\/\//i.test(e))
        try {
          return new URL(e).hostname
        } catch {
          return
        }
    }
    let tA = (0, h.YK)({
        check_domain_availability_and_price_active: {
          id: "localConversation.mcpToolActivity.vercel.check_domain_availability_and_price.active",
          defaultMessage: "Checking domain availability",
        },
        check_domain_availability_and_price_completed: {
          id: "localConversation.mcpToolActivity.vercel.check_domain_availability_and_price.completed",
          defaultMessage: "Checked domain availability",
        },
        check_domain_availability_and_price_activeWithContext: {
          id: "localConversation.mcpToolActivity.vercel.check_domain_availability_and_price.activeWithContext",
          defaultMessage: 'Checking domain availability "{itemName}"',
        },
        check_domain_availability_and_price_completedWithContext: {
          id: "localConversation.mcpToolActivity.vercel.check_domain_availability_and_price.completedWithContext",
          defaultMessage: 'Checked domain availability "{itemName}"',
        },
        deploy_to_vercel_active: {
          id: "localConversation.mcpToolActivity.vercel.deploy_to_vercel.active",
          defaultMessage: "Deploying to Vercel",
        },
        deploy_to_vercel_completed: {
          id: "localConversation.mcpToolActivity.vercel.deploy_to_vercel.completed",
          defaultMessage: "Deployed to Vercel",
        },
        deploy_to_vercel_activeWithContext: {
          id: "localConversation.mcpToolActivity.vercel.deploy_to_vercel.activeWithContext",
          defaultMessage: 'Deploying to Vercel "{itemName}"',
        },
        deploy_to_vercel_completedWithContext: {
          id: "localConversation.mcpToolActivity.vercel.deploy_to_vercel.completedWithContext",
          defaultMessage: 'Deployed to Vercel "{itemName}"',
        },
        get_access_to_vercel_url_active: {
          id: "localConversation.mcpToolActivity.vercel.get_access_to_vercel_url.active",
          defaultMessage: "Getting deployment access",
        },
        get_access_to_vercel_url_completed: {
          id: "localConversation.mcpToolActivity.vercel.get_access_to_vercel_url.completed",
          defaultMessage: "Got deployment access",
        },
        get_access_to_vercel_url_activeWithContext: {
          id: "localConversation.mcpToolActivity.vercel.get_access_to_vercel_url.activeWithContext",
          defaultMessage: 'Getting deployment access "{itemName}"',
        },
        get_access_to_vercel_url_completedWithContext: {
          id: "localConversation.mcpToolActivity.vercel.get_access_to_vercel_url.completedWithContext",
          defaultMessage: 'Got deployment access "{itemName}"',
        },
        get_deployment_active: {
          id: "localConversation.mcpToolActivity.vercel.get_deployment.active",
          defaultMessage: "Getting deployment",
        },
        get_deployment_completed: {
          id: "localConversation.mcpToolActivity.vercel.get_deployment.completed",
          defaultMessage: "Got deployment",
        },
        get_deployment_activeWithContext: {
          id: "localConversation.mcpToolActivity.vercel.get_deployment.activeWithContext",
          defaultMessage: 'Getting deployment "{itemName}"',
        },
        get_deployment_completedWithContext: {
          id: "localConversation.mcpToolActivity.vercel.get_deployment.completedWithContext",
          defaultMessage: 'Got deployment "{itemName}"',
        },
        get_deployment_build_logs_active: {
          id: "localConversation.mcpToolActivity.vercel.get_deployment_build_logs.active",
          defaultMessage: "Getting build logs",
        },
        get_deployment_build_logs_completed: {
          id: "localConversation.mcpToolActivity.vercel.get_deployment_build_logs.completed",
          defaultMessage: "Got build logs",
        },
        get_deployment_build_logs_activeWithTarget: {
          id: "localConversation.mcpToolActivity.vercel.get_deployment_build_logs.activeWithTarget",
          defaultMessage: "Getting build logs for {target}",
        },
        get_deployment_build_logs_completedWithTarget: {
          id: "localConversation.mcpToolActivity.vercel.get_deployment_build_logs.completedWithTarget",
          defaultMessage: "Got build logs for {target}",
        },
        get_project_active: {
          id: "localConversation.mcpToolActivity.vercel.get_project.active",
          defaultMessage: "Getting project",
        },
        get_project_completed: {
          id: "localConversation.mcpToolActivity.vercel.get_project.completed",
          defaultMessage: "Got project",
        },
        get_project_activeWithContext: {
          id: "localConversation.mcpToolActivity.vercel.get_project.activeWithContext",
          defaultMessage: 'Getting project "{itemName}"',
        },
        get_project_completedWithContext: {
          id: "localConversation.mcpToolActivity.vercel.get_project.completedWithContext",
          defaultMessage: 'Got project "{itemName}"',
        },
        import_claude_design_from_url_active: {
          id: "localConversation.mcpToolActivity.vercel.import-claude-design-from-url.active",
          defaultMessage: "Importing Claude design",
        },
        import_claude_design_from_url_completed: {
          id: "localConversation.mcpToolActivity.vercel.import-claude-design-from-url.completed",
          defaultMessage: "Imported Claude design",
        },
        list_deployments_active: {
          id: "localConversation.mcpToolActivity.vercel.list_deployments.active",
          defaultMessage: "Listing deployments",
        },
        list_deployments_completed: {
          id: "localConversation.mcpToolActivity.vercel.list_deployments.completed",
          defaultMessage: "Listed deployments",
        },
        list_deployments_activeWithProject: {
          id: "localConversation.mcpToolActivity.vercel.list_deployments.activeWithProject",
          defaultMessage: 'Listing deployments for "{target}"',
        },
        list_deployments_completedWithProject: {
          id: "localConversation.mcpToolActivity.vercel.list_deployments.completedWithProject",
          defaultMessage: 'Listed deployments for "{target}"',
        },
        list_deployments_activeWithTeam: {
          id: "localConversation.mcpToolActivity.vercel.list_deployments.activeWithTeam",
          defaultMessage: 'Listing deployments for team "{target}"',
        },
        list_deployments_completedWithTeam: {
          id: "localConversation.mcpToolActivity.vercel.list_deployments.completedWithTeam",
          defaultMessage: 'Listed deployments for team "{target}"',
        },
        list_projects_active: {
          id: "localConversation.mcpToolActivity.vercel.list_projects.active",
          defaultMessage: "Listing projects",
        },
        list_projects_completed: {
          id: "localConversation.mcpToolActivity.vercel.list_projects.completed",
          defaultMessage: "Listed projects",
        },
        list_projects_activeWithTeam: {
          id: "localConversation.mcpToolActivity.vercel.list_projects.activeWithTeam",
          defaultMessage: 'Listing projects for team "{target}"',
        },
        list_projects_completedWithTeam: {
          id: "localConversation.mcpToolActivity.vercel.list_projects.completedWithTeam",
          defaultMessage: 'Listed projects for team "{target}"',
        },
        list_teams_active: {
          id: "localConversation.mcpToolActivity.vercel.list_teams.active",
          defaultMessage: "Listing teams",
        },
        list_teams_completed: {
          id: "localConversation.mcpToolActivity.vercel.list_teams.completed",
          defaultMessage: "Listed teams",
        },
        list_teams_activeWithQuery: {
          id: "localConversation.mcpToolActivity.vercel.list_teams.activeWithQuery",
          defaultMessage: 'Listing teams "{query}"',
        },
        list_teams_completedWithQuery: {
          id: "localConversation.mcpToolActivity.vercel.list_teams.completedWithQuery",
          defaultMessage: 'Listed teams "{query}"',
        },
        search_vercel_documentation_active: {
          id: "localConversation.mcpToolActivity.vercel.search_vercel_documentation.active",
          defaultMessage: "Searching Vercel docs",
        },
        search_vercel_documentation_completed: {
          id: "localConversation.mcpToolActivity.vercel.search_vercel_documentation.completed",
          defaultMessage: "Searched Vercel docs",
        },
        search_vercel_documentation_activeWithQuery: {
          id: "localConversation.mcpToolActivity.vercel.search_vercel_documentation.activeWithQuery",
          defaultMessage: 'Searching Vercel docs "{query}"',
        },
        search_vercel_documentation_completedWithQuery: {
          id: "localConversation.mcpToolActivity.vercel.search_vercel_documentation.completedWithQuery",
          defaultMessage: 'Searched Vercel docs "{query}"',
        },
        web_fetch_vercel_url_active: {
          id: "localConversation.mcpToolActivity.vercel.web_fetch_vercel_url.active",
          defaultMessage: "Fetching deployment URL",
        },
        web_fetch_vercel_url_completed: {
          id: "localConversation.mcpToolActivity.vercel.web_fetch_vercel_url.completed",
          defaultMessage: "Fetched deployment URL",
        },
        web_fetch_vercel_url_activeWithContext: {
          id: "localConversation.mcpToolActivity.vercel.web_fetch_vercel_url.activeWithContext",
          defaultMessage: 'Fetching deployment URL "{itemName}"',
        },
        web_fetch_vercel_url_completedWithContext: {
          id: "localConversation.mcpToolActivity.vercel.web_fetch_vercel_url.completedWithContext",
          defaultMessage: 'Fetched deployment URL "{itemName}"',
        },
      }),
      tT = (0, W.Ys)({
        appRegistryKey: "wallet",
        getMessages: () => tb,
        toolArgumentsSchema: f.Ikc({}).strip(),
        tools: {},
      }),
      tb = (0, h.YK)({
        open_vgs_card_enrollment_active: {
          id: "localConversation.mcpToolActivity.wallet.open_vgs_card_enrollment.active",
          defaultMessage: "Opening card form",
        },
        open_vgs_card_enrollment_completed: {
          id: "localConversation.mcpToolActivity.wallet.open_vgs_card_enrollment.completed",
          defaultMessage: "Add card to wallet",
        },
        generate_cryptogram_from_saved_card_active: {
          id: "localConversation.mcpToolActivity.wallet.generate_cryptogram_from_saved_card.active",
          defaultMessage: "Generating payment credential",
        },
        generate_cryptogram_from_saved_card_completed: {
          id: "localConversation.mcpToolActivity.wallet.generate_cryptogram_from_saved_card.completed",
          defaultMessage: "Generate payment credential",
        },
      })
    var tw = a("Hkqr"),
      tx = a("acxW")
    let tW = {
        activity: eI,
        approval: function ({ toolArguments: e, toolKey: t }) {
          let a = eD[t]
          if (null == a) return null
          let o = eS.safeParse(e)
          if (!o.success) return a({}, "save")
          let i = o.data
          return a(i, null == i.id ? "create" : "update")
        },
      },
      tk = { activity: e5, approval: e2 },
      tj = new Map([
        ["figma", { activity: R, approval: N }],
        [
          "github",
          {
            activity: z,
            approval: function ({ toolArguments: e, toolKey: t }) {
              let a = Z[t]
              if (null == a) return null
              let o = $.safeParse(e)
              return {
                descriptor: a,
                values: (function (e) {
                  var t, a
                  let o,
                    i,
                    l,
                    s,
                    c,
                    n = E(e.assignees),
                    r = H(e.base ?? e.base_branch),
                    d = H(e.base_ref),
                    p = H(e.body),
                    m = H(e.branch),
                    _ = H(e.branch_name),
                    v = H(e.comment),
                    u = H(e.head ?? e.head_branch),
                    g = H(e.head_repo),
                    h = H(e.label),
                    f = E(e.labels),
                    C = H(e.message),
                    y = H(e.path),
                    M = H(e.reaction?.replaceAll("_", " ")),
                    A = H(e.repo_full_name ?? e.repository_full_name),
                    {
                      review: T,
                      reviewers: b,
                      teamReviewers: w,
                      reviewAction: x,
                      reviewerContext: W,
                    } = ((o = H((a = e).review)),
                    (i = E(a.reviewers)),
                    (l = E(a.team_reviewers)),
                    (s =
                      null == a.action
                        ? "other"
                        : { APPROVE: "approve", COMMENT: "comment", REQUEST_CHANGES: "requestChanges" }[a.action]),
                    (c = "peopleAndTeams"),
                    "" === i ? (c = "" === l ? "none" : "teams") : "" === l && (c = "people"),
                    { review: o, reviewers: i, teamReviewers: l, reviewAction: s, reviewerContext: c }),
                    k = H(e.title),
                    j = "repositoryAndBranch"
                  return (
                    "" === g ? (j = "" === u ? "none" : "branch") : "" === u && (j = "repository"),
                    {
                      assignees: n,
                      baseBranch: r,
                      baseRef: d,
                      body: p,
                      bodyChange: ((t = e.body), null == t ? "unset" : "" === p ? "clear" : "set"),
                      branch: m,
                      branchName: _,
                      comment: v,
                      draft: !0 === e.draft ? "yes" : "no",
                      force: !0 === e.force ? "yes" : "no",
                      hasAssignees: J(n),
                      hasBaseBranch: J(r),
                      hasBaseRef: J(d),
                      hasBranch: J(m),
                      hasBranchName: J(_),
                      hasComment: J(v),
                      hasHeadBranch: J(u),
                      hasIssueNumber: J(e.issue_number),
                      hasLabel: J(h),
                      hasLabels: J(f),
                      hasMergeMethod: J(e.merge_method),
                      hasMilestone: J(e.milestone),
                      hasMessage: J(C),
                      hasPath: J(y),
                      hasPullRequestNumber: J(e.pr_number),
                      hasReaction: J(M),
                      hasRepository: J(A),
                      hasReview: J(T),
                      hasSourceIssueNumber: J(e.issue),
                      hasState: J(e.state),
                      hasTitle: J(k),
                      headBranch: u,
                      headRepository: g,
                      issueNumber: e.issue_number ?? 0,
                      label: h,
                      labels: f,
                      mergeMethod: e.merge_method ?? "other",
                      milestone: e.milestone ?? 0,
                      message: C,
                      path: y,
                      pullRequestNumber: e.pr_number ?? 0,
                      pullRequestSourceContext: j,
                      reaction: M,
                      repository: A,
                      review: T,
                      reviewAction: x,
                      reviewerContext: W,
                      reviewers: b,
                      sourceIssueNumber: e.issue ?? 0,
                      state: e.state ?? "other",
                      teamReviewers: w,
                      title: k,
                    }
                  )
                })(o.success ? o.data : {}),
              }
            },
          },
        ],
        ["gmail", { activity: eo, approval: ei }],
        ["google_calendar", { activity: em, approval: e_ }],
        ["google_drive", { activity: ew, approval: ex }],
        ["linear", tW],
        ["linear_mcp_server", tW],
        ["notion", tk],
        ["notion_mcp_server", tk],
        ["slack", { activity: ts, approval: tc }],
        ["browser", { activity: x.FY }],
        ["sites", { activity: e9 }],
        ["vercel", { activity: tu }],
        ["wallet", { activity: tT }],
      ]),
      tP = new WeakMap(),
      tq = f.Ikc({
        "openai/toolInvocation/invoking": f
          .YjP()
          .trim()
          .min(1)
          .optional()
          .catch(void 0),
        "openai/toolInvocation/invoked": f
          .YjP()
          .trim()
          .min(1)
          .optional()
          .catch(void 0),
      })
    function tR(e) {
      let t = !1
      return {
        label: tN({
          ...e,
          onReadPlainTextResult: () => {
            t = !0
          },
        }),
        readsPlainText: t,
      }
    }
    function tN({
      onReadPlainTextResult: e,
      appContext: t,
      completed: a,
      intl: o,
      pluginId: i,
      serverName: l,
      matchingApp: s,
      nativeDesktopAppMetadata: c,
      nodeReplActivityTitle: n,
      platform: r = "macOS",
      source: d,
      toolArguments: p,
      toolResult: m,
      toolName: _,
      toolDisplay: v,
      toolDefinition: u,
    }) {
      var h, f
      let W = (0, T.ji)({ pluginId: i, appContext: t, toolDisplay: v, matchingApp: s, serverName: l, toolName: _ }),
        k =
          null == W
            ? null
            : (0, T.g1)({
                tool: W,
                arguments: p,
                completed: a,
                failed: (0, tx.Cb)({ result: m ?? null, isCodexAppsServer: "codex_apps" === l }),
                result: m,
                serverName: l,
              })
      if (null != k) return o.formatMessage(k.message, k.values)
      let j = v?.hideInvocationTitle ? void 0 : (n ?? (0, g.o_)(_, p))
      if (null != j && "js" !== j.toLowerCase()) return j
      let P = (0, M.p)({ appContext: t, matchingApp: s, serverName: l, toolName: _ })
      if (null != P) {
        let e = (0, A.g)({ completed: a, tool: tS({ matchingApp: P, toolName: t?.actionName ?? _ }), toolArguments: p })
        if (null != e) return o.formatMessage(e)
      }
      let q = tq.safeParse(u?._meta).data,
        R = a ? v?.invoked : v?.invoking,
        N = a ? q?.["openai/toolInvocation/invoked"] : q?.["openai/toolInvocation/invoking"],
        G = !(0, tx.Cb)({ result: m ?? null, isCodexAppsServer: "codex_apps" === l }) && (!a || m?.type === "success"),
        L = tI(s, t),
        S = tV({ matchingApp: L, toolName: t?.actionName ?? _ }),
        D = tD(S),
        F = !1
      for (let e of [G ? R : null, G ? N : null, v?.title, (0, C.f8)(u)]) {
        let a = e?.trim()
        if (!a) continue
        let o = a.toLowerCase()
        if (
          o !== _.toLowerCase() &&
          o !== t?.actionName?.toLowerCase() &&
          o !== u?.name?.toLowerCase() &&
          !(/^[\w.-]+$/.test(a) && tS({ matchingApp: L, toolName: a }) === D)
        )
          return a
        F = !0
      }
      let I = null == L && "browser_run_code_unsafe" === D,
        V = "js" === D && null != l && (0, g.qO)(l)
      if (!G && (I || V))
        return o.formatMessage({
          id: "localConversation.mcpToolActivity.code.attempted",
          defaultMessage: "Tried to run code",
        })
      let Y = tY(S)
      if (!G) return Y
      let U =
          (I
            ? (0, x.KW)(a, o)
            : (function (e, t) {
                if (e?.kind === "browserUse")
                  return "chrome" === e.backend
                    ? t.formatMessage({
                        id: "localConversation.pendingMcpToolCalls.usedChrome",
                        defaultMessage: "Used Chrome",
                      })
                    : t.formatMessage({
                        id: "localConversation.pendingMcpToolCalls.usedBrowser",
                        defaultMessage: "Used the browser",
                      })
              })(d, o)) ??
          (V
            ? ((h = a),
              (f = o),
              h
                ? f.formatMessage({
                    id: "localConversation.mcpToolActivity.code.completed",
                    defaultMessage: "Ran code",
                  })
                : f.formatMessage({
                    id: "localConversation.mcpToolActivity.code.active",
                    defaultMessage: "Running code",
                  }))
            : Y),
        O = (function (e, t) {
          if ("computer-use" === e) return b.$z
          if (null == t) return null
          for (let e of tL(t)) {
            let t = tj.get(e)
            if (null != t) return t.activity
          }
          return null
        })(l, L),
        $ = m
      if (null != O && F && "codex_apps" === l && m?.type === "success" && null != m.structuredContent) {
        let e = (0, y.O9)({ isCodexAppsServer: !0, toolResult: m.raw })
        e !== m.raw && ($ = (0, w.gv)(e, null, "completed"))
      }
      let Q = O?.({
        onReadPlainTextResult: e,
        completed: a,
        intl: o,
        matchingApp: L,
        nativeDesktopAppMetadata: c ?? null,
        platform: r,
        toolArguments: p,
        toolKey: D,
        toolResult: $ ?? null,
      })
      return F &&
        a &&
        "codex_apps" === l &&
        m?.type === "success" &&
        null == m.structuredContent &&
        0 === m.content.length
        ? Y
        : (Q ?? U)
    }
    function tG({ approval: e, matchingApp: t }) {
      let a = (0, x.Dd)(e)
      if (null != a) return a
      let o = e.tool_name?.trim()
      if (o) {
        let t = t$.get(e.connector_id)?.get(o.slice(o.lastIndexOf(".") + 1))
        if (null != t) return { descriptor: t }
      }
      let i = o || e.tool_title?.trim()
      if (null == i || 0 === i.length) return null
      if ("connector_openai_pages" === e.connector_id)
        return (0, A.W)({
          tool: tS({
            matchingApp: { id: e.connector_id, name: "ChatGPT Space", pluginDisplayNames: ["pages"] },
            toolName: i,
          }),
          toolArguments: e.tool_params,
        })
      let l = t ?? {
          id: e.connector_id,
          name: e.connector_name ?? i.split(".")[0] ?? e.connector_id,
          pluginDisplayNames: [],
        },
        s = tS({ matchingApp: l, toolName: i }),
        c = tL(l)
      for (let [t, { approval: a }] of tj)
        if (a && c.includes(t)) return a({ toolArguments: e.tool_params, toolKey: s })
      return null
    }
    function tL(e) {
      return (0, tw.m5)(e).map((e) => e.join("_"))
    }
    function tS({ matchingApp: e, toolName: t }) {
      return tD(tV({ matchingApp: e, toolName: t }))
    }
    function tD(e) {
      return (0, tw.Ay)(e).join("_")
    }
    function tF({ appContext: e, toolName: t, matchingApp: a }) {
      return tY(tV({ matchingApp: tI(a, e), toolName: e?.actionName ?? t }))
    }
    function tI(e, t) {
      return null != e || null == t
        ? e
        : { id: t.connectorId, name: t.appName ?? t.connectorId, pluginDisplayNames: [] }
    }
    function tV({ matchingApp: e, toolName: t }) {
      var a
      let o,
        i = (0, tw.Ay)(t),
        l =
          null == e
            ? []
            : ((a = e),
              null == (o = tP.get(a)) &&
                ((o = (0, tw.m5)(a)
                  .flatMap(tU)
                  .sort((e, t) => t.length - e.length)),
                tP.set(a, o)),
              o)
      for (; i.length > 0;) {
        let e = l.find((e) => (0, tw.OJ)(i, e))
        if (null == e) break
        i = i.slice(e.length)
      }
      return 0 === i.length ? t : i.join(" ")
    }
    function tY(e) {
      return (0, u.g)(e, { style: "sentence" })
    }
    function tU(e) {
      if ("mcp" === e.at(-1)) return [e, [...e, "server"]]
      let t = [...e, "mcp"]
      return "mcp" === e.at(-2) && "server" === e.at(-1) ? [e, t] : [e, t, [...t, "server"]]
    }
    let tO = (0, h.YK)({
        show_connection_suggestions: {
          id: "composer.mcpToolCallApproval.health.connectionSuggestions",
          defaultMessage: "Allow ChatGPT to show health account connection options?",
        },
        health_summary: {
          id: "composer.mcpToolCallApproval.health.summary",
          defaultMessage: "Allow ChatGPT to read a summary of your connected health data?",
        },
        open_medical_resource: {
          id: "composer.mcpToolCallApproval.health.medicalResource",
          defaultMessage: "Allow ChatGPT to read details from your connected medical records?",
        },
      }),
      t$ = new Map([[v.xs, new Map(Object.entries(tO))]])
  },
  csnw(e, t, a) {
    let o = ["count", "total", "total_count", "totalCount"]
    function i(e) {
      var t
      return null == e || "object" != typeof e || "success" !== e.type
        ? null
        : (e.structuredContent ?? (null == (t = e.raw) || "object" != typeof t ? null : (t.structuredContent ?? null)))
    }
    a.d(
      t,
      {},
      {
        O: i,
        o: function ({ countKeys: e = [], preferredKeys: t, toolResult: a }) {
          let l = i(a)
          return null == l
            ? null
            : (function ({ countKeys: e, preferredKeys: t, structuredContent: a }) {
                if (Array.isArray(a)) return a.length
                if (null == a || "object" != typeof a) return null
                for (let e of t) {
                  let t = a[e]
                  if (Array.isArray(t)) return t.length
                }
                for (let t of e) {
                  let e = a[t]
                  if ("number" == typeof e && Number.isInteger(e) && e >= 0) return e
                }
                let o = Object.values(a).filter(Array.isArray)
                return 1 === o.length ? o[0].length : null
              })({ countKeys: [...e, ...o], preferredKeys: t, structuredContent: l })
        },
      },
    )
  },
  wE2l(e, t, a) {
    a.d(
      t,
      {},
      {
        p: function ({ appContext: e, matchingApp: t, serverName: a, toolName: o }) {
          let i = e?.connectorId ?? t?.id,
            l = null == i && ("pages" === a || ("codex_apps" === a && o.startsWith("pages_")))
          return "connector_openai_pages" === i || l
            ? { id: "connector_openai_pages", name: "ChatGPT Space", pluginDisplayNames: ["pages"] }
            : null
        },
      },
    )
  },
  uWou(e, t, a) {
    var o = a("H5Qk"),
      i = a("ASxG")
    let l = i.Ikc({ action: i.YjP(), active: i.zMY().optional() }),
      s = i.Ikc({ page_id: i.YjP().trim().min(1) }),
      c = (0, o.YK)({
        edit_page_approval: {
          id: "localConversation.pageToolApproval.editPageWithMention",
          defaultMessage: "Allow ChatGPT to edit <page></page>?",
        },
        edit_page_approval_without_target: {
          id: "localConversation.pageToolApproval.editPageWithoutTarget",
          defaultMessage: "Allow ChatGPT to edit this Page?",
        },
        comment_approval: {
          id: "localConversation.pageToolApproval.comment",
          defaultMessage:
            "{action, select, add {Allow ChatGPT to post a comment?} reply {Allow ChatGPT to reply to this comment?} edit {Allow ChatGPT to edit this comment?} delete_message {Allow ChatGPT to delete this comment?} delete_thread {Allow ChatGPT to delete this discussion?} resolve {Allow ChatGPT to mark this discussion as resolved?} reopen {Allow ChatGPT to reopen this discussion?} react {Allow ChatGPT to add a reaction?} remove_reaction {Allow ChatGPT to remove its reaction?} other {Allow ChatGPT to update this comment?}}",
        },
        connect_spaces_artifact_active: {
          id: "localConversation.pageToolActivity.connect_spaces_artifact.active",
          defaultMessage: "Connecting artifact",
        },
        connect_spaces_artifact_completed: {
          id: "localConversation.pageToolActivity.connect_spaces_artifact.completed",
          defaultMessage: "Checked artifact connection",
        },
        connect_spaces_artifact_completedFollowing: {
          id: "localConversation.pageToolActivity.connect_spaces_artifact.completedFollowing",
          defaultMessage: "checked artifact connection",
        },
        read_artifact_active: {
          id: "localConversation.pageToolActivity.read_artifact.active",
          defaultMessage: "Connecting artifact",
        },
        read_artifact_completed: {
          id: "localConversation.pageToolActivity.read_artifact.completed",
          defaultMessage: "Read artifact",
        },
        read_artifact_completedFollowing: {
          id: "localConversation.pageToolActivity.read_artifact.completedFollowing",
          defaultMessage: "read artifact",
        },
        read_page_reference_active: {
          id: "localConversation.pageToolActivity.read_page_reference.active",
          defaultMessage: "Reading Page reference",
        },
        read_page_reference_completed: {
          id: "localConversation.pageToolActivity.read_page_reference.completed",
          defaultMessage: "Read Page reference",
        },
        read_page_reference_completedFollowing: {
          id: "localConversation.pageToolActivity.read_page_reference.completedFollowing",
          defaultMessage: "read Page reference",
        },
        read_page_transcript_active: {
          id: "localConversation.pageToolActivity.read_page_transcript.active",
          defaultMessage: "Reading meeting transcript",
        },
        read_page_transcript_completed: {
          id: "localConversation.pageToolActivity.read_page_transcript.completed",
          defaultMessage: "Read meeting transcript",
        },
        read_page_transcript_completedFollowing: {
          id: "localConversation.pageToolActivity.read_page_transcript.completedFollowing",
          defaultMessage: "read meeting transcript",
        },
        list_spaces_active: {
          id: "localConversation.pageToolActivity.list_spaces.active",
          defaultMessage: "Listing spaces",
        },
        list_spaces_completed: {
          id: "localConversation.pageToolActivity.list_spaces.completed",
          defaultMessage: "Listed spaces",
        },
        list_spaces_completedFollowing: {
          id: "localConversation.pageToolActivity.list_spaces.completedFollowing",
          defaultMessage: "listed spaces",
        },
        get_space_active: {
          id: "localConversation.pageToolActivity.get_space.active",
          defaultMessage: "Reading space",
        },
        get_space_completed: {
          id: "localConversation.pageToolActivity.get_space.completed",
          defaultMessage: "Read space",
        },
        get_space_completedFollowing: {
          id: "localConversation.pageToolActivity.get_space.completedFollowing",
          defaultMessage: "read space",
        },
        create_space_active: {
          id: "localConversation.pageToolActivity.create_space.active",
          defaultMessage: "Creating space",
        },
        create_space_completed: {
          id: "localConversation.pageToolActivity.create_space.completed",
          defaultMessage: "Created space",
        },
        create_space_completedFollowing: {
          id: "localConversation.pageToolActivity.create_space.completedFollowing",
          defaultMessage: "created space",
        },
        list_pages_active: {
          id: "localConversation.pageToolActivity.list_pages.active",
          defaultMessage: "Listing pages",
        },
        list_pages_completed: {
          id: "localConversation.pageToolActivity.list_pages.completed",
          defaultMessage: "Listed pages",
        },
        list_pages_completedFollowing: {
          id: "localConversation.pageToolActivity.list_pages.completedFollowing",
          defaultMessage: "listed pages",
        },
        find_pages_active: {
          id: "localConversation.pageToolActivity.find_pages.active",
          defaultMessage: "Searching pages",
        },
        find_pages_completed: {
          id: "localConversation.pageToolActivity.find_pages.completed",
          defaultMessage: "Searched pages",
        },
        find_pages_completedFollowing: {
          id: "localConversation.pageToolActivity.find_pages.completedFollowing",
          defaultMessage: "searched pages",
        },
        create_page_active: {
          id: "localConversation.pageToolActivity.create_page.active",
          defaultMessage: "Creating page",
        },
        create_page_completed: {
          id: "localConversation.pageToolActivity.create_page.completed",
          defaultMessage: "Created page",
        },
        create_page_completedFollowing: {
          id: "localConversation.pageToolActivity.create_page.completedFollowing",
          defaultMessage: "created page",
        },
        move_page_active: { id: "localConversation.pageToolActivity.move_page.active", defaultMessage: "Moving page" },
        move_page_completed: {
          id: "localConversation.pageToolActivity.move_page.completed",
          defaultMessage: "Moved page",
        },
        move_page_completedFollowing: {
          id: "localConversation.pageToolActivity.move_page.completedFollowing",
          defaultMessage: "moved page",
        },
        read_page_active: { id: "localConversation.pageToolActivity.read_page.active", defaultMessage: "Reading page" },
        read_page_completed: {
          id: "localConversation.pageToolActivity.read_page.completed",
          defaultMessage: "Read page",
        },
        read_page_completedFollowing: {
          id: "localConversation.pageToolActivity.read_page.completedFollowing",
          defaultMessage: "read page",
        },
        read_page_changes_active: {
          id: "localConversation.pageToolActivity.read_page_changes.active",
          defaultMessage: "Checking page changes",
        },
        read_page_changes_completed: {
          id: "localConversation.pageToolActivity.read_page_changes.completed",
          defaultMessage: "Checked page changes",
        },
        read_page_changes_completedFollowing: {
          id: "localConversation.pageToolActivity.read_page_changes.completedFollowing",
          defaultMessage: "checked page changes",
        },
        edit_page_active: { id: "localConversation.pageToolActivity.edit_page.active", defaultMessage: "Editing page" },
        edit_page_completed: {
          id: "localConversation.pageToolActivity.edit_page.completed",
          defaultMessage: "Edited page",
        },
        edit_page_completedFollowing: {
          id: "localConversation.pageToolActivity.edit_page.completedFollowing",
          defaultMessage: "edited page",
        },
        create_page_visualization_active: {
          id: "localConversation.pageToolActivity.create_page_visualization.active",
          defaultMessage: "Adding visualization",
        },
        create_page_visualization_completed: {
          id: "localConversation.pageToolActivity.create_page_visualization.completed",
          defaultMessage: "Added visualization",
        },
        create_page_visualization_completedFollowing: {
          id: "localConversation.pageToolActivity.create_page_visualization.completedFollowing",
          defaultMessage: "added visualization",
        },
        list_page_comments_active: {
          id: "localConversation.pageToolActivity.list_page_comments.active",
          defaultMessage: "Reading comments",
        },
        list_page_comments_completed: {
          id: "localConversation.pageToolActivity.list_page_comments.completed",
          defaultMessage: "Read comments",
        },
        list_page_comments_completedFollowing: {
          id: "localConversation.pageToolActivity.list_page_comments.completedFollowing",
          defaultMessage: "read comments",
        },
        manage_page_comment_active: {
          id: "localConversation.pageToolActivity.manage_page_comment.active",
          defaultMessage: "Updating comment",
        },
        manage_page_comment_completed: {
          id: "localConversation.pageToolActivity.manage_page_comment.completed",
          defaultMessage: "Updated comment",
        },
        manage_page_comment_completedFollowing: {
          id: "localConversation.pageToolActivity.manage_page_comment.completedFollowing",
          defaultMessage: "updated comment",
        },
        search_sharing_recipients_active: {
          id: "localConversation.pageToolActivity.search_sharing_recipients.active",
          defaultMessage: "Searching people and groups",
        },
        search_sharing_recipients_completed: {
          id: "localConversation.pageToolActivity.search_sharing_recipients.completed",
          defaultMessage: "Searched people and groups",
        },
        search_sharing_recipients_completedFollowing: {
          id: "localConversation.pageToolActivity.search_sharing_recipients.completedFollowing",
          defaultMessage: "searched people and groups",
        },
        get_page_sharing_active: {
          id: "localConversation.pageToolActivity.get_page_sharing.active",
          defaultMessage: "Checking page access",
        },
        get_page_sharing_completed: {
          id: "localConversation.pageToolActivity.get_page_sharing.completed",
          defaultMessage: "Checked page access",
        },
        get_page_sharing_completedFollowing: {
          id: "localConversation.pageToolActivity.get_page_sharing.completedFollowing",
          defaultMessage: "checked page access",
        },
        get_space_sharing_active: {
          id: "localConversation.pageToolActivity.get_space_sharing.active",
          defaultMessage: "Checking space access",
        },
        get_space_sharing_completed: {
          id: "localConversation.pageToolActivity.get_space_sharing.completed",
          defaultMessage: "Checked space access",
        },
        get_space_sharing_completedFollowing: {
          id: "localConversation.pageToolActivity.get_space_sharing.completedFollowing",
          defaultMessage: "checked space access",
        },
        update_page_sharing_active: {
          id: "localConversation.pageToolActivity.update_page_sharing.active",
          defaultMessage: "Updating page access",
        },
        update_page_sharing_completed: {
          id: "localConversation.pageToolActivity.update_page_sharing.completed",
          defaultMessage: "Requested page access change",
        },
        update_page_sharing_completedFollowing: {
          id: "localConversation.pageToolActivity.update_page_sharing.completedFollowing",
          defaultMessage: "requested page access change",
        },
        update_space_sharing_active: {
          id: "localConversation.pageToolActivity.update_space_sharing.active",
          defaultMessage: "Updating space access",
        },
        update_space_sharing_completed: {
          id: "localConversation.pageToolActivity.update_space_sharing.completed",
          defaultMessage: "Updated space access",
        },
        update_space_sharing_completedFollowing: {
          id: "localConversation.pageToolActivity.update_space_sharing.completedFollowing",
          defaultMessage: "updated space access",
        },
        comment_add_active: {
          id: "localConversation.pageToolActivity.comment_add.active",
          defaultMessage: "Adding comment",
        },
        comment_add_completed: {
          id: "localConversation.pageToolActivity.comment_add.completed",
          defaultMessage: "Added comment",
        },
        comment_add_completedFollowing: {
          id: "localConversation.pageToolActivity.comment_add.completedFollowing",
          defaultMessage: "added comment",
        },
        comment_reply_active: {
          id: "localConversation.pageToolActivity.comment_reply.active",
          defaultMessage: "Replying to comment",
        },
        comment_reply_completed: {
          id: "localConversation.pageToolActivity.comment_reply.completed",
          defaultMessage: "Replied to comment",
        },
        comment_reply_completedFollowing: {
          id: "localConversation.pageToolActivity.comment_reply.completedFollowing",
          defaultMessage: "replied to comment",
        },
        comment_resolve_active: {
          id: "localConversation.pageToolActivity.comment_resolve.active",
          defaultMessage: "Resolving comment",
        },
        comment_resolve_completed: {
          id: "localConversation.pageToolActivity.comment_resolve.completed",
          defaultMessage: "Resolved comment",
        },
        comment_resolve_completedFollowing: {
          id: "localConversation.pageToolActivity.comment_resolve.completedFollowing",
          defaultMessage: "resolved comment",
        },
        comment_reopen_active: {
          id: "localConversation.pageToolActivity.comment_reopen.active",
          defaultMessage: "Reopening comment",
        },
        comment_reopen_completed: {
          id: "localConversation.pageToolActivity.comment_reopen.completed",
          defaultMessage: "Reopened comment",
        },
        comment_reopen_completedFollowing: {
          id: "localConversation.pageToolActivity.comment_reopen.completedFollowing",
          defaultMessage: "reopened comment",
        },
        comment_react_active: {
          id: "localConversation.pageToolActivity.comment_react.active",
          defaultMessage: "Adding reaction",
        },
        comment_react_completed: {
          id: "localConversation.pageToolActivity.comment_react.completed",
          defaultMessage: "Added reaction",
        },
        comment_react_completedFollowing: {
          id: "localConversation.pageToolActivity.comment_react.completedFollowing",
          defaultMessage: "added reaction",
        },
        comment_remove_reaction_active: {
          id: "localConversation.pageToolActivity.comment_remove_reaction.active",
          defaultMessage: "Removing reaction",
        },
        comment_remove_reaction_completed: {
          id: "localConversation.pageToolActivity.comment_remove_reaction.completed",
          defaultMessage: "Removed reaction",
        },
        comment_remove_reaction_completedFollowing: {
          id: "localConversation.pageToolActivity.comment_remove_reaction.completedFollowing",
          defaultMessage: "removed reaction",
        },
      }),
      n = new Map(
        [
          "list_spaces",
          "get_space",
          "create_space",
          "list_pages",
          "find_pages",
          "create_page",
          "move_page",
          "read_page",
          "read_artifact",
          "connect_spaces_artifact",
          "read_page_reference",
          "read_page_transcript",
          "read_page_changes",
          "edit_page",
          "create_page_visualization",
          "list_page_comments",
          "manage_page_comment",
          "search_sharing_recipients",
          "get_page_sharing",
          "get_space_sharing",
          "update_page_sharing",
          "update_space_sharing",
        ].map((e) => [
          e,
          {
            active: c[`${e}_active`],
            completed: c[`${e}_completed`],
            completedFollowing: c[`${e}_completedFollowing`],
          },
        ]),
      ),
      r = new Map(
        ["add", "reply", "resolve", "reopen", "react", "remove_reaction"].map((e) => [
          e,
          {
            active: c[`comment_${e}_active`],
            completed: c[`comment_${e}_completed`],
            completedFollowing: c[`comment_${e}_completedFollowing`],
          },
        ]),
      )
    a.d(
      t,
      {},
      {
        W: function ({ tool: e, toolArguments: t }) {
          if ("edit_page" === e || "patch_page" === e) {
            let e = s.safeParse(t)
            return {
              descriptor: e.success ? c.edit_page_approval : c.edit_page_approval_without_target,
              pageId: e.success ? e.data.page_id : void 0,
            }
          }
          if ("reply_page_comment" === e) return { descriptor: c.comment_approval, values: { action: "reply" } }
          if ("manage_page_comment" !== e) return null
          let a = l.safeParse(t)
          return a.success
            ? {
                descriptor: c.comment_approval,
                values: {
                  action: "react" === a.data.action && !1 === a.data.active ? "remove_reaction" : a.data.action,
                },
              }
            : null
        },
        g: function ({ tool: e, toolArguments: t, completed: a, isLeadingSummaryPart: o = !0 }) {
          let i = n.get(e)
          if (("reply_page_comment" === e && (i = r.get("reply")), "manage_page_comment" === e)) {
            let e = l.safeParse(t)
            if (e.success) {
              let t = "react" === e.data.action && !1 === e.data.active ? "remove_reaction" : e.data.action
              i = r.get(t) ?? i
            }
          }
          return null == i ? null : a ? (o ? i.completed : i.completedFollowing) : i.active
        },
      },
    )
  },
  suxU(e, t, a) {
    let o = (0, a("xvF4").a)({
      name: "photo-sparkle-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.509766, y: 2.175781, width: 12.980469, height: 11.646484 },
        visualBounds: { x: 1.509766, y: 2.175781, width: 12.980469, height: 11.646484 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.509766, y: 2.175781, width: 12.980469, height: 11.646484 },
        center: { x: 8, y: 7.999023 },
        insets: { top: 2.175781, right: 1.509765, bottom: 2.177735, left: 1.509766 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 7.999023 }, foreground: { x: 8, y: 7.999023 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.85 4.275c0.0875 0 0.225 0.05 0.2875 0.175l0.0125 0.0625 0.0125 0 0 0.0375 0.0125 0.1125 0.05 0.2c0.1 0.45 0.2625 0.7875 0.5125 1.0375 0.2875 0.3 0.7125 0.5 1.3125 0.575 0.1125 0.0125 0.175 0.0625 0.225 0.1375 0.0375 0.0625 0.05 0.125 0.05 0.175 0 0.05-0.0125 0.1125-0.05 0.175-0.05 0.0625-0.1125 0.125-0.225 0.1375-0.5875 0.075-1.0125 0.275-1.3125 0.575-0.3 0.3-0.5 0.725-0.575 1.3125-0.0125 0.1125-0.0625 0.175-0.1375 0.2125-0.0625 0.05-0.125 0.0625-0.175 0.0625-0.05 0-0.1125-0.0125-0.175-0.0625-0.0625-0.0375-0.125-0.1-0.1375-0.2125-0.075-0.6-0.275-1.025-0.575-1.3125-0.3-0.3-0.7375-0.4875-1.35-0.575-0.2-0.025-0.275-0.2-0.2625-0.3125 0-0.1125 0.0625-0.2875 0.2625-0.3125l0.1125-0.0125c0.5625-0.1 0.9625-0.2875 1.2375-0.5625 0.3-0.3 0.4875-0.7375 0.575-1.35v0l0.0125-0.0375 0 0c0.0375-0.175 0.2-0.2375 0.3-0.2375z" fill="currentColor"/> <path d="M11.8625 2.175c1.45 0 2.625 1.175 2.625 2.625v6.4c0 1.45-1.175 2.625-2.625 2.625h-7.725c-1.45 0-2.625-1.175-2.625-2.625v-6.4c0-1.45 1.175-2.625 2.625-2.625h7.725zM5.7 9.275c-0.4-0.3875-1.0375-0.3875-1.425 0l-1.7875 1.7875v0.1375c0 0.9125 0.7375 1.6375 1.65 1.6375h5.125l-3.5625-3.5625zM4.1375 3.1625c-0.9125 0-1.65 0.725-1.65 1.6375v4.875l1.0875-1.0875c0.775-0.7875 2.0375-0.775 2.8125 0l4.2625 4.25h1.2125c0.9125 0 1.65-0.725 1.65-1.6375v-6.4c0-0.9125-0.7375-1.6375-1.65-1.6375h-7.725z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { q: o })
  },
  SDZ9(e, t, a) {
    let o = (0, a("xvF4").a)({
      name: "square-stack-fanned-text-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.524414, y: 1.511719, width: 13.106445, height: 12.954956 },
        visualBounds: { x: 1.524414, y: 1.511719, width: 13.106445, height: 12.954956 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.524414, y: 1.511719, width: 13.106445, height: 12.954956 },
        center: { x: 8.077637, y: 7.989197 },
        insets: { top: 1.511719, right: 1.369141, bottom: 1.533325, left: 1.524414 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.077637, y: 7.989197 }, foreground: { x: 8.077637, y: 7.989197 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M7.7125 7.8c0.2875-0.025 0.55 0.1875 0.575 0.475 0.025 0.2875-0.1875 0.5375-0.475 0.5625l-2.6875 0.2625c-0.2875 0.025-0.5375-0.1875-0.575-0.475-0.025-0.2875 0.1875-0.55 0.475-0.575l2.6875-0.25z" fill="currentColor"/> <path d="M9.025 4.8125c0.2875-0.025 0.55 0.1875 0.575 0.475 0.025 0.2875-0.1875 0.5375-0.475 0.5625l-4.4125 0.425c-0.2875 0.025-0.5375-0.175-0.575-0.475-0.025-0.2875 0.1875-0.5375 0.475-0.5625l4.4125-0.425z" fill="currentColor"/> <path d="M9.1875 1.525c1.3125-0.125 2.475 0.85 2.5875 2.175l0.0375 0.4625 0.6375 0.05c1.3125 0.1125 2.2875 1.275 2.175 2.5875l-0.4875 5.4875c-0.1125 1.3125-1.275 2.2875-2.5875 2.175l-5.475-0.4875c-1.0375-0.0875-1.85-0.8125-2.1-1.7625-1.0375-0.1875-1.8625-1.0375-1.9625-2.1375l-0.475-5.4875c-0.125-1.3125 0.85-2.475 2.175-2.5875l5.475-0.475zM12.2625 9.175c0.1125 1.3125-0.8625 2.475-2.175 2.5875l-5 0.4375c0.2 0.4 0.6 0.6875 1.075 0.7375l5.475 0.475c0.7375 0.0625 1.3875-0.4875 1.4625-1.225l0.475-5.475c0.0625-0.7375-0.4875-1.3875-1.225-1.45l-0.4375-0.0375 0.35 3.95zM9.275 2.5625l-5.475 0.4875c-0.7375 0.0625-1.2875 0.7125-1.225 1.45l0.4875 5.475c0.0625 0.7375 0.7125 1.2875 1.45 1.225l5.475-0.4875c0.7375-0.0625 1.2875-0.7125 1.225-1.45l-0.475-5.475c-0.075-0.7375-0.725-1.2875-1.4625-1.225z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { U: o })
  },
}
//# sourceMappingURL=164460.fe78c871a9.js.map
