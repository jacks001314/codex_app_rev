export const __rspack_esm_ids = [312708]
export const __webpack_modules__ = {
  m15V(e, i, t) {
    var a = t("fo2r"),
      s = t("OWtl")
    let n = (0, a.bD)(s.u, (e) => null)
    t.d(i, {}, { v: n })
  },
  uC11(e, i, t) {
    t.d(i, { GptPluginMigrationDialog: () => eT })
    var a = t("alUj"),
      s = t("niyd"),
      n = t("JyQW"),
      l = t("zoXj"),
      r = t("Qj3r"),
      o = t("CpsU"),
      d = t.n(o),
      u = t("nuXe"),
      c = t.n(u),
      g = t("fo2r"),
      p = t("AApV"),
      f = t("VsZQ"),
      h = t("Uokk"),
      m = t("To5n"),
      v = t("ASxG"),
      _ = t("hOO0"),
      b = t("Ietk"),
      y = t("SPnB"),
      x = t("OFP1"),
      k = t("h6fL"),
      w = t("OAko"),
      j = t("ygO2"),
      C = t("fUne"),
      A = t("mUDD"),
      P = t("Ot7V"),
      M = t("SGsN"),
      z = t("K4kL"),
      I = t("k7G6"),
      T = t("WzdM"),
      S = t("ugfi"),
      N = t("Epxj"),
      F = t("jaeI"),
      G = t("sLlu"),
      q = t("OWtl"),
      Y = t("hZax"),
      O = t("JYRT"),
      D = t("Kwur"),
      E = t("wrCb"),
      U = t("m15V"),
      W = t("DY7H"),
      B = t("z0fI"),
      L = t("H5Qk"),
      R = t("MM0V"),
      H = t("v2mk"),
      K = t("eShZ")
    function $(e) {
      if (
        null == e ||
        "request" === e.kind ||
        ("validation" === e.kind ? 400 !== e.status : 400 !== e.status && 502 !== e.status)
      )
        return
      let i = new Set()
      for (let t of e.issues) {
        if (
          "knowledge_file" !== t.resource.type ||
          !t.resource.id?.trim() ||
          ![
            "download_failed",
            "timeout",
            "download_timeout",
            "knowledge_file_download_failed",
            "knowledge_file_metadata_unavailable",
            "knowledge_file_not_found",
            "knowledge_file_too_large",
            "invalid_file_size",
            "invalid_knowledge_filename",
          ].includes(t.code)
        )
          return
        i.add(t.resource.id)
      }
      if (null != e.failedFiles) {
        for (let t of e.failedFiles)
          if ("profile_picture" !== t.type) {
            if (!t.file_id?.trim()) return
            i.add(t.file_id)
          }
      }
      return i.size > 0 ? [...i] : void 0
    }
    let Q = v.KCZ([
        v
          .YjP()
          .min(1)
          .transform((e) => ({ message: e, suggestion: void 0 })),
        v.Ikc({ message: v.YjP().min(1), suggestion: v.YjP().optional() }),
      ]),
      Z = v.KCZ([
        v.k5n([
          "gpt_plugin_migration_source_changed",
          "gpt_plugin_migration_owner_changed",
          "gpt_plugin_migration_editor_access_failed",
        ]),
        v.Ikc({ code: v.euz("gpt_plugin_migration_editor_access_failed") }).transform((e) => e.code),
        v
          .Ikc({
            type: v.euz("apps_sdk_error"),
            error_code: v.k5n(["gpt_plugin_migration_in_progress", "gpt_plugin_migration_conflict"]),
          })
          .transform((e) => e.error_code),
      ]),
      J = v.Ikc({
        code: v.YjP(),
        resource: v.Ikc({
          type: v.k5n(["gpt", "action", "app", "knowledge_file", "knowledge_files", "profile_picture", "plugin"]),
          id: v.YjP().nullish(),
          name: v.YjP().nullish(),
          url: v.YjP().nullish(),
          tool_id: v.YjP().nullish(),
        }),
        field: v.YjP().nullish(),
        message: v.YjP(),
        suggestion: v.YjP(),
        actual: v.aig().nullish(),
        limit: v.aig().nullish(),
      }),
      V = v.Ikc({
        type: v.k5n(["profile_picture", "knowledge_file"]),
        file_id: v.YjP().nullish(),
        code: v.k5n(["download_failed", "invalid_file", "timeout"]),
        message: v.YjP(),
      }),
      X = v.Ikc({ code: v.euz("gpt_plugin_incompatible"), issues: v.YOg(J), failed_files: v.YOg(V).nullish() }),
      ee = v.Ikc({ code: v.euz("gpt_plugin_file_copy_failed"), issues: v.YOg(J), failed_files: v.YOg(V) })
    function ei(e) {
      if (!(e instanceof K.FetchError)) return { kind: "request" }
      try {
        let i = v.Ikc({ detail: v.L5J() }).parse(JSON.parse(e.message)),
          t = ee.safeParse(i.detail)
        if (t.success)
          return { kind: "file_copy", status: e.status, issues: t.data.issues, failedFiles: t.data.failed_files }
        let a = X.safeParse(i.detail)
        if (a.success)
          return { kind: "validation", status: e.status, issues: a.data.issues, failedFiles: a.data.failed_files }
        let s = Z.safeParse(i.detail).data,
          n =
            i.detail !== s && (400 === e.status || "gpt_plugin_migration_editor_access_failed" === s)
              ? Q.safeParse(i.detail).data
              : void 0
        return {
          kind: "request",
          status: e.status,
          errorCode: s,
          backendMessage: n?.message,
          backendSuggestion: n?.suggestion,
        }
      } catch {
        return { kind: "request", status: e.status }
      }
    }
    function et(e, i, t = !1, s = !1) {
      let n = "validation" === e.kind || "file_copy" === e.kind,
        l =
          n || "request" === e.kind
            ? (function (e) {
                if ("request" === e.kind)
                  return e.backendMessage &&
                    (!e.errorCode || "gpt_plugin_migration_editor_access_failed" === e.errorCode)
                    ? [{ message: e.backendMessage, suggestion: e.backendSuggestion }]
                    : void 0
                if (e.issues.length > 0) {
                  let i = e.issues.every((e) => "skill_bundle_too_large" === e.code),
                    t = e.issues.every(
                      (e) =>
                        "knowledge_file" === e.resource.type &&
                        [
                          "download_failed",
                          "timeout",
                          "download_timeout",
                          "knowledge_file_download_failed",
                          "knowledge_file_metadata_unavailable",
                        ].includes(e.code),
                    )
                  return i || t ? void 0 : e.issues
                }
                let i = e.failedFiles?.filter((e) => "knowledge_file" === e.type)
                return i?.some((e) => "invalid_file" === e.code) ? i : void 0
              })(e)
            : void 0
      if (l) {
        let r = n && 0 === e.issues.length ? e.failedFiles?.filter((e) => "knowledge_file" === e.type) : void 0
        return {
          title: (0, a.jsx)(h.A, { ...ea.failed }),
          description: (0, a.jsxs)("div", {
            className: "flex flex-col gap-3 text-start wrap-anywhere",
            children: [
              t && !s ? (0, a.jsx)(h.A, { ...es.readOnly }) : null,
              l.map((s, l) => {
                let o = n ? e.issues[l]?.resource : void 0,
                  d = o?.type === "knowledge_file" ? o.id : r?.[l]?.file_id,
                  u = null != d ? i?.find((e) => (e.file_id || e.id) === d) : void 0,
                  c = o?.name || (u?.file_response_type === "full_file_response" ? u.name : void 0) || d
                return (0, a.jsx)(
                  R.l,
                  {
                    type: "warning",
                    variant: "callout",
                    layout: "vertical",
                    title: c ? (0, a.jsx)("span", { className: "select-text", children: c }) : void 0,
                    content: (0, a.jsxs)("div", {
                      className: "flex flex-col gap-2 whitespace-pre-wrap select-none",
                      children: [
                        (0, a.jsx)("p", { children: s.message }),
                        !t && s.suggestion && (0, a.jsx)("p", { children: s.suggestion }),
                      ],
                    }),
                  },
                  l,
                )
              }),
            ],
          }),
        }
      }
      let r = "failed",
        o = []
      if (n) {
        let s = e.issues.find((e) => "skill_bundle_too_large" === e.code)
        if (s)
          return {
            title: (0, a.jsx)(h.A, { ...ea.bundleSize }),
            description: t
              ? (0, a.jsx)(h.A, { ...es.readOnly })
              : (0, a.jsxs)(a.Fragment, {
                  children: [(0, a.jsx)("p", { children: s.message }), (0, a.jsx)("p", { children: s.suggestion })],
                }),
          }
        let n = e.issues.filter((e) => "knowledge_file" === e.resource.type),
          l = e.failedFiles?.filter((e) => "knowledge_file" === e.type)
        ;((o = (
          l?.length
            ? l.map((e) => ({
                id: e.file_id,
                name: n.find((i) => null != e.file_id && i.resource.id === e.file_id)?.resource.name,
              }))
            : n.map((e) => e.resource)
        ).map((e) => {
          let t = null == e.id ? void 0 : i?.find((i) => i.file_id === e.id)
          return e.name || (t?.file_response_type === "full_file_response" ? (t.name ?? void 0) : void 0)
        })).length > 0 ||
          "file_copy" === e.kind) &&
          (r = "copy")
      } else {
        var d
        r =
          "unavailable" === (d = e).kind
            ? "unavailable"
            : "request" === d.kind && "gpt_plugin_migration_editor_access_failed" === d.errorCode
              ? "editorAccess"
              : 401 === d.status
                ? "authentication"
                : (0, H.E)(d.status, 403, 404)
                  ? "unavailable"
                  : "request" !== d.kind
                    ? "preview"
                    : 409 !== d.status
                      ? (0, H.E)(d.status, 500, 502)
                        ? "failed"
                        : "unknown"
                      : "gpt_plugin_migration_in_progress" === d.errorCode
                        ? "running"
                        : (0, H.E)(
                              d.errorCode,
                              "gpt_plugin_migration_conflict",
                              "gpt_plugin_migration_source_changed",
                              "gpt_plugin_migration_owner_changed",
                            )
                          ? "changed"
                          : "conflict"
      }
      let u = {
        count: o.length,
        named: o.length > 0 && o.every((e) => !!e) ? "all" : "some",
        first: o[0] ?? "",
        second: o[1] ?? "",
        remaining: o.length - 1,
      }
      return {
        title: (0, a.jsx)(h.A, { ...ea["editorAccess" === r ? "failed" : r], values: u }),
        description: (0, a.jsx)(h.A, { ...es[r], values: u }),
      }
    }
    let ea = (0, L.YK)({
        unavailable: {
          id: "chatgptConversations.gpts.migration.failure.unavailable.title",
          defaultMessage: "Migration unavailable",
        },
        preview: {
          id: "chatgptConversations.gpts.migration.failure.preview.title",
          defaultMessage: "We couldn\u2019t check this GPT",
        },
        authentication: {
          id: "chatgptConversations.gpts.migration.failure.authentication.title",
          defaultMessage: "Sign in to continue",
        },
        bundleSize: {
          id: "chatgptConversations.gpts.migration.failure.bundleSize.title",
          defaultMessage: "Plugin exceeds the size limit",
        },
        failed: { id: "chatgptConversations.gpts.migration.failure.failed.title", defaultMessage: "Migration failed" },
        unknown: {
          id: "chatgptConversations.gpts.migration.failure.unknown.title",
          defaultMessage: "We couldn\u2019t confirm migration",
        },
        running: {
          id: "chatgptConversations.gpts.migration.failure.running.title",
          defaultMessage: "Migration is already running",
        },
        changed: {
          id: "chatgptConversations.gpts.migration.failure.changed.title",
          defaultMessage: "Something changed during migration",
        },
        conflict: {
          id: "chatgptConversations.gpts.migration.failure.conflict.title",
          defaultMessage: "Migration couldn\u2019t continue",
        },
        copy: {
          id: "chatgptConversations.gpts.migration.failure.copy.title",
          defaultMessage:
            "{count, plural, one {Knowledge file couldn\u2019t be copied} other {Knowledge files couldn\u2019t be copied}}",
        },
      }),
      es = (0, L.YK)({
        unavailable: {
          id: "chatgptConversations.gpts.migration.failure.unavailable.detail",
          defaultMessage: "We couldn\u2019t confirm that this GPT is available to migrate",
        },
        preview: {
          id: "chatgptConversations.gpts.migration.failure.preview.detail",
          defaultMessage:
            "We couldn\u2019t load this GPT\u2019s saved settings to check whether it\u2019s ready to migrate",
        },
        authentication: {
          id: "chatgptConversations.gpts.migration.failure.authentication.detail",
          defaultMessage: "Your session expired. Sign in again, then retry migration.",
        },
        failed: {
          id: "chatgptConversations.gpts.migration.failure.failed.detail",
          defaultMessage: "We couldn\u2019t finish migration. Try again to continue.",
        },
        unknown: {
          id: "chatgptConversations.gpts.migration.failure.unknown.detail",
          defaultMessage: "Try again to check whether your plugin was created and continue migration",
        },
        running: {
          id: "chatgptConversations.gpts.migration.failure.running.detail",
          defaultMessage: "Wait up to 5 minutes, then try again",
        },
        changed: {
          id: "chatgptConversations.gpts.migration.failure.changed.detail",
          defaultMessage: "The GPT, its owner, or the plugin changed. Try again to use the latest settings.",
        },
        conflict: {
          id: "chatgptConversations.gpts.migration.failure.conflict.detail",
          defaultMessage:
            "Another migration may be running, or the GPT or plugin may have changed. Wait a moment, then try again.",
        },
        editorAccess: {
          id: "chatgptConversations.gpts.migration.failure.editorAccess.detail",
          defaultMessage: "Your plugin was created, but we couldn\u2019t finish setting up your access. Try again.",
        },
        copy: {
          id: "chatgptConversations.gpts.migration.failure.copy.detail",
          defaultMessage:
            "{named, select, all {{count, plural, one {We couldn\u2019t copy {first} to the plugin. Try again.} =2 {We couldn\u2019t copy {first} and {second} to the plugin. Try again.} other {We couldn\u2019t copy {first} and {remaining, number} other files to the plugin. Try again.}}} other {{count, plural, one {We couldn\u2019t copy a knowledge file to the plugin. Try again.} other {We couldn\u2019t copy some knowledge files to the plugin. Try again.}}}}",
        },
        readOnly: {
          id: "chatgptConversations.gpts.migration.failure.readOnly.detail",
          defaultMessage:
            "This GPT can\u2019t be migrated with its current settings. GPT editing and publishing are no longer available.",
        },
      })
    function en(e) {
      let i,
        t,
        n,
        l,
        r,
        o,
        d,
        u = (0, s.c)(23),
        { fileCheck: c, files: g, canOmitOversizedFiles: p, canEdit: f } = e
      if (
        u[0] !== f ||
        u[1] !== p ||
        u[2] !== c.maxFileBytes ||
        u[3] !== c.oversized ||
        u[4] !== c.profilePicture ||
        u[5] !== c.unavailable ||
        u[6] !== c.unchecked ||
        u[7] !== g
      ) {
        let e = new Map(g?.map(eg)),
          s = "unavailable"
        ;(p ? (s = "omit") : f && (s = "edit"),
          (i = "flex flex-col gap-3 wrap-anywhere"),
          (t = "alert"),
          (n = c.oversized?.length
            ? (0, a.jsx)("p", {
                children: (0, a.jsx)(h.A, {
                  id: "chatgptConversations.gpts.migration.readiness.oversizedFilesNamedLimitHelp",
                  defaultMessage:
                    "<strong>{filenames}</strong> {count, plural, one {exceeds} other {exceed}} the {maxFileSizeMb, number} MB limit and can\u2019t migrate. {recovery, select, omit {Choose Migrate anyway to create the plugin {count, plural, one {without it} other {without them}}.} edit {Replace {count, plural, one {it with a smaller file} other {them with smaller files}} and publish the GPT again.} other {GPT editing and publishing are no longer available.}}",
                  values: {
                    filenames: (0, a.jsx)(L.dT, {
                      value: c.oversized.map((i) => i.name || e.get(i.fileId) || i.fileId),
                      type: "conjunction",
                    }),
                    count: c.oversized.length,
                    maxFileSizeMb: c.maxFileBytes / 1048576,
                    recovery: s,
                    strong: ec,
                  },
                }),
              })
            : null),
          u[14] !== c.profilePicture
            ? ((l =
                null != c.profilePicture
                  ? (0, a.jsxs)("p", {
                      children: [
                        "tooLarge" === c.profilePicture.status
                          ? (0, a.jsx)(h.A, {
                              id: "chatgptConversations.gpts.migration.readiness.profilePictureTooLargeNamedHelp",
                              defaultMessage:
                                "<strong>{filename}</strong> exceeds the 5 MB limit and won\u2019t migrate. You can add a new profile picture to the plugin after migration.",
                              values: { filename: c.profilePicture.name || c.profilePicture.fileId, strong: eu },
                            })
                          : null,
                        "unavailable" === c.profilePicture.status
                          ? (0, a.jsx)(h.A, {
                              id: "chatgptConversations.gpts.migration.readiness.profilePictureUnavailableNamedHelp",
                              defaultMessage:
                                "<strong>{filename}</strong> couldn\u2019t be accessed. You can still try migrating.",
                              values: { filename: c.profilePicture.name || c.profilePicture.fileId, strong: ed },
                            })
                          : null,
                        "unchecked" === c.profilePicture.status
                          ? (0, a.jsx)(h.A, {
                              id: "chatgptConversations.gpts.migration.readiness.profilePictureUncheckedNamedHelp",
                              defaultMessage:
                                "<strong>{filename}</strong> couldn\u2019t be checked. You can still try migrating.",
                              values: { filename: c.profilePicture.name || c.profilePicture.fileId, strong: eo },
                            })
                          : null,
                      ],
                    })
                  : null),
              (u[14] = c.profilePicture),
              (u[15] = l))
            : (l = u[15]),
          (r = c.unavailable.length
            ? (0, a.jsx)("p", {
                children: (0, a.jsx)(h.A, {
                  id: "chatgptConversations.gpts.migration.readiness.unavailableFilesNamedHelp",
                  defaultMessage:
                    "<strong>{filenames}</strong> couldn\u2019t be accessed. {count, plural, one {It may have been deleted or you may no longer have access. You can still try migrating with it.} other {They may have been deleted or you may no longer have access. You can still try migrating with them.}}",
                  values: {
                    filenames: (0, a.jsx)(L.dT, {
                      value: c.unavailable.map((i) => e.get(i) || i),
                      type: "conjunction",
                    }),
                    count: c.unavailable.length,
                    strong: er,
                  },
                }),
              })
            : null),
          (o = c.unchecked.length
            ? (0, a.jsx)("p", {
                children: (0, a.jsx)(h.A, {
                  id: "chatgptConversations.gpts.migration.readiness.uncheckedFilesNamedHelp",
                  defaultMessage:
                    "<strong>{filenames}</strong> couldn\u2019t be checked. You can still try migrating {count, plural, one {with this file} other {with these files}}.",
                  values: {
                    filenames: (0, a.jsx)(L.dT, { value: c.unchecked.map((i) => e.get(i) || i), type: "conjunction" }),
                    count: c.unchecked.length,
                    strong: el,
                  },
                }),
              })
            : null),
          (u[0] = f),
          (u[1] = p),
          (u[2] = c.maxFileBytes),
          (u[3] = c.oversized),
          (u[4] = c.profilePicture),
          (u[5] = c.unavailable),
          (u[6] = c.unchecked),
          (u[7] = g),
          (u[8] = i),
          (u[9] = t),
          (u[10] = n),
          (u[11] = l),
          (u[12] = r),
          (u[13] = o))
      } else ((i = u[8]), (t = u[9]), (n = u[10]), (l = u[11]), (r = u[12]), (o = u[13]))
      return (
        u[16] !== i || u[17] !== t || u[18] !== n || u[19] !== l || u[20] !== r || u[21] !== o
          ? ((d = (0, a.jsxs)("div", { className: i, role: t, children: [n, l, r, o] })),
            (u[16] = i),
            (u[17] = t),
            (u[18] = n),
            (u[19] = l),
            (u[20] = r),
            (u[21] = o),
            (u[22] = d))
          : (d = u[22]),
        d
      )
    }
    function el(e) {
      return (0, a.jsx)("strong", { className: "font-medium select-text", children: e })
    }
    function er(e) {
      return (0, a.jsx)("strong", { className: "font-medium select-text", children: e })
    }
    function eo(e) {
      return (0, a.jsx)("strong", { className: "font-medium select-text", children: e })
    }
    function ed(e) {
      return (0, a.jsx)("strong", { className: "font-medium select-text", children: e })
    }
    function eu(e) {
      return (0, a.jsx)("strong", { className: "font-medium select-text", children: e })
    }
    function ec(e) {
      return (0, a.jsx)("strong", { className: "font-medium select-text", children: e })
    }
    function eg(e) {
      let i = e.file_id || e.id
      return [i, ("full_file_response" === e.file_response_type && e.name) || i]
    }
    let ep = v.aig().int().positive().catch(0x6400000)
    var ef = t("ZTXF"),
      eh = t("g2DC"),
      em = t("on57"),
      ev = t("bVeK")
    function e_(e) {
      let i,
        t,
        n,
        l,
        r,
        o = (0, s.c)(18),
        { unavailable: d, canEdit: u, canOmit: c, editingDisabled: g } = e
      if (u && !g && !c) {
        let e, i
        return (
          o[0] !== d ? ((e = d.map(ey)), (o[0] = d), (o[1] = e)) : (e = o[1]),
          o[2] !== e
            ? ((i = (0, a.jsx)("ul", { className: "flex flex-col gap-3 wrap-anywhere", children: e })),
              (o[2] = e),
              (o[3] = i))
            : (i = o[3]),
          i
        )
      }
      if (c) {
        let e
        ;(o[4] !== u || o[5] !== g
          ? ((e =
              u && !g
                ? (0, a.jsx)(h.A, {
                    id: "chatgptConversations.gpts.migration.unavailableAppsOmitOrEdit",
                    defaultMessage:
                      "These apps aren\u2019t available to you. Edit the GPT to remove or replace them, or migrate without them.",
                  })
                : (0, a.jsx)(h.A, {
                    id: "chatgptConversations.gpts.migration.unavailableAppsOmit",
                    defaultMessage: "These apps aren\u2019t available to you. You can migrate without them.",
                  })),
            (o[4] = u),
            (o[5] = g),
            (o[6] = e))
          : (e = o[6]),
          (i = e))
      } else if (g) {
        let e
        ;(o[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "chatgptConversations.gpts.migration.unavailableAppsReadOnly",
              defaultMessage:
                "This GPT can\u2019t be migrated because required apps are unavailable. GPT editing and publishing are no longer available.",
            })),
            (o[7] = e))
          : (e = o[7]),
          (i = e))
      } else {
        let e
        ;(o[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "chatgptConversations.gpts.migration.unavailableAppsOwnerHelp",
              defaultMessage:
                "Ask the GPT owner to remove or replace the unavailable apps and publish an update before migrating",
            })),
            (o[8] = e))
          : (e = o[8]),
          (i = e))
      }
      return (
        o[9] !== i
          ? ((t = (0, a.jsx)("p", { className: "select-none", children: i })), (o[9] = i), (o[10] = t))
          : (t = o[10]),
        o[11] !== d ? ((n = d.map(eb)), (o[11] = d), (o[12] = n)) : (n = o[12]),
        o[13] !== n
          ? ((l = (0, a.jsx)("ul", { className: "flex flex-col gap-1 wrap-anywhere select-text", children: n })),
            (o[13] = n),
            (o[14] = l))
          : (l = o[14]),
        o[15] !== t || o[16] !== l
          ? ((r = (0, a.jsxs)("div", { className: "flex flex-col gap-3", children: [t, l] })),
            (o[15] = t),
            (o[16] = l),
            (o[17] = r))
          : (r = o[17]),
        r
      )
    }
    function eb(e) {
      return (0, a.jsx)("li", { children: e }, e)
    }
    function ey(e) {
      return (0, a.jsx)(
        "li",
        {
          children: (0, a.jsx)(h.A, {
            id: "chatgptConversations.gpts.migration.unavailableApp.edit_help",
            defaultMessage:
              "<strong>{appName}</strong> is no longer available. Edit the GPT to remove or replace it with an available app.",
            values: { appName: e, strong: ex },
          }),
        },
        e,
      )
    }
    function ex(e) {
      return (0, a.jsx)("strong", { className: "font-medium select-text", children: e }, "strong")
    }
    function ek(e) {
      let i,
        t,
        n,
        l,
        r,
        o,
        d,
        u,
        c,
        g,
        p,
        f,
        m,
        v,
        _,
        b,
        y,
        x,
        k,
        w = (0, s.c)(123),
        {
          sourceAudience: j,
          files: C,
          appCheck: A,
          canMigrate: P,
          canPublishPlugin: M,
          canSharePlugin: z,
          failure: I,
          fileCheck: T,
          hasCustomActions: S,
          isCheckingSharing: N,
          isWorkspaceAccount: F,
          sharingCheckFailed: G,
          sharingChecked: q,
          canEdit: Y,
          canOmitUnavailableApps: O,
          canOmitOversizedFiles: D,
          editingDisabled: E,
        } = e,
        U = A?.status === "loading",
        W = A?.status === "ready",
        B = P && W
      if (
        w[0] !== A ||
        w[1] !== W ||
        w[2] !== Y ||
        w[3] !== P ||
        w[4] !== D ||
        w[5] !== O ||
        w[6] !== M ||
        w[7] !== z ||
        w[8] !== E ||
        w[9] !== I ||
        w[10] !== T ||
        w[11] !== C ||
        w[12] !== S ||
        w[13] !== N ||
        w[14] !== F ||
        w[15] !== B ||
        w[16] !== G ||
        w[17] !== q ||
        w[18] !== j
      ) {
        let e,
          s,
          p,
          f,
          m,
          v,
          _,
          b = null != I && "request" !== I.kind ? I.issues.filter(ew) : [],
          y = b.length || (T?.oversized?.length ?? 0),
          x = T?.unavailable.length ?? 0,
          k = T?.profilePicture?.status,
          U = y > 0 || x > 0 || T?.profilePicture != null,
          L = (T?.unchecked.length ?? 0) > 0
        if (
          ((d = U || L),
          (r = eC.noIssues),
          B && I?.kind !== "request"
            ? null != I || U
              ? (r = eC.needsReview)
              : L && (r = eC.fileCheckFailed)
            : (r = eC.checkFailed),
          w[29] !== r ? ((e = (0, a.jsx)(h.A, { ...r })), (w[29] = r), (w[30] = e)) : (e = w[30]),
          (o = e),
          y > 0)
        )
          o = (0, a.jsx)(h.A, {
            id: "chatgptConversations.gpts.migration.readiness.oversizedCount",
            defaultMessage: "{count, plural, one {# file is too large} other {# files are too large}}",
            values: { count: y },
          })
        else if (x > 0) {
          let e
          ;(w[31] !== x
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.readiness.unavailableFileCount",
                defaultMessage: "{count, plural, one {# file unavailable} other {# files unavailable}}",
                values: { count: x },
              })),
              (w[31] = x),
              (w[32] = e))
            : (e = w[32]),
            (o = e))
        } else if ("tooLarge" === k) {
          let e
          ;(w[33] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.readiness.profilePictureTooLarge",
                defaultMessage: "Profile picture too large",
              })),
              (w[33] = e))
            : (e = w[33]),
            (o = e))
        } else if ("unavailable" === k) {
          let e
          ;(w[34] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.readiness.profilePictureUnavailable",
                defaultMessage: "Profile picture unavailable",
              })),
              (w[34] = e))
            : (e = w[34]),
            (o = e))
        } else if ("unchecked" === k) {
          let e
          ;(w[35] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.readiness.profilePictureUnchecked",
                defaultMessage: "Couldn\u2019t check profile picture",
              })),
              (w[35] = e))
            : (e = w[35]),
            (o = e))
        }
        let R = W ? A.apps : void 0
        ;((u = W && null == R), w[36] !== R ? ((s = R ?? {}), (w[36] = R), (w[37] = s)) : (s = w[37]))
        let { unavailable: H, disabledByAdmin: K } = s
        w[38] !== H ? ((p = void 0 === H ? [] : H), (w[38] = H), (w[39] = p)) : (p = w[39])
        let $ = p
        w[40] !== K ? ((f = void 0 === K ? [] : K), (w[40] = K), (w[41] = f)) : (f = w[41])
        let Q = f,
          Z = $.length > 0,
          J = Q.length > 0,
          V = $.length + Q.length
        if (
          ((t = eC.noIssues),
          !B || u
            ? (t = eC.checkFailed)
            : Z
              ? (t = eC.appsUnavailable)
              : J
                ? (t = eC.appsDisabled)
                : S && (t = eC.unsupportedActions),
          w[42] !== t ? ((m = (0, a.jsx)(h.A, { ...t })), (w[42] = t), (w[43] = m)) : (m = w[43]),
          (n = m),
          Z && J)
        ) {
          let e
          ;(w[44] !== V
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.readiness.appIssueCount",
                defaultMessage: "{count, plural, one {# app needs attention} other {# apps need attention}}",
                values: { count: V },
              })),
              (w[44] = V),
              (w[45] = e))
            : (e = w[45]),
            (n = e))
        } else if (Z) {
          let e
          ;(w[46] !== $.length
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.readiness.unavailableAppCount",
                defaultMessage: "{count, plural, one {# app is unavailable} other {# apps are unavailable}}",
                values: { count: $.length },
              })),
              (w[46] = $.length),
              (w[47] = e))
            : (e = w[47]),
            (n = e))
        } else if (J) {
          let e
          ;(w[48] !== Q.length
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.readiness.disabledAppCount",
                defaultMessage: "{count, plural, one {# app is disabled} other {# apps are disabled}}",
                values: { count: Q.length },
              })),
              (w[48] = Q.length),
              (w[49] = e))
            : (e = w[49]),
            (n = e))
        }
        if (
          (w[50] !== P ||
          w[51] !== M ||
          w[52] !== z ||
          w[53] !== N ||
          w[54] !== F ||
          w[55] !== G ||
          w[56] !== q ||
          w[57] !== j
            ? ((v = (function ({
                sourceAudience: e,
                canMigrate: i,
                isWorkspaceAccount: t,
                canSharePlugin: a,
                canPublishPlugin: s,
                isCheckingSharing: n,
                sharingCheckFailed: l,
                sharingChecked: r,
              }) {
                return i
                  ? n
                    ? "restricted"
                    : l
                      ? "error"
                      : t
                        ? r
                          ? "public" === e
                            ? a
                              ? s
                                ? "publicBoth"
                                : "publicShare"
                              : s
                                ? "publicPublish"
                                : "publicDisabled"
                            : "shared" !== e || a
                              ? "published" !== e || s
                                ? a
                                  ? "enabled"
                                  : s
                                    ? "publish"
                                    : "private" === e
                                      ? "private"
                                      : "disabled"
                                : a
                                  ? "publishUnavailable"
                                  : "publishPrivate"
                              : "sharedUnavailable"
                          : "restricted"
                        : "public" === e
                          ? "publicPrivate"
                          : "personal"
                  : "unavailable"
              })({
                sourceAudience: j,
                canMigrate: P,
                isWorkspaceAccount: F,
                canSharePlugin: z,
                canPublishPlugin: M,
                isCheckingSharing: N,
                sharingCheckFailed: G,
                sharingChecked: q,
              })),
              (w[50] = P),
              (w[51] = M),
              (w[52] = z),
              (w[53] = N),
              (w[54] = F),
              (w[55] = G),
              (w[56] = q),
              (w[57] = j),
              (w[58] = v))
            : (v = w[58]),
          (c = v),
          w[59] === Symbol.for("react.memo_cache_sentinel")
            ? ((_ = [
                "disabled",
                "sharedUnavailable",
                "publishUnavailable",
                "publishPrivate",
                "publicBoth",
                "publicShare",
                "publicPublish",
                "publicDisabled",
                "publicPrivate",
              ]),
              (w[59] = _))
            : (_ = w[59]),
          (g = _.includes(c)),
          u)
        ) {
          let e
          ;(w[60] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.readiness.appLookupFailed",
                defaultMessage:
                  "We couldn\u2019t confirm whether this GPT\u2019s required apps are available and enabled. Check again before migrating.",
              })),
              (w[60] = e))
            : (e = w[60]),
            (i = e))
        } else if (V > 0 || S) {
          let e,
            t,
            s,
            n,
            l = V > 0 ? "alert" : void 0
          if (
            (w[61] !== Y || w[62] !== O || w[63] !== E || w[64] !== Z || w[65] !== $
              ? ((e = Z ? (0, a.jsx)(e_, { unavailable: $, canEdit: Y, canOmit: O, editingDisabled: E }) : null),
                (w[61] = Y),
                (w[62] = O),
                (w[63] = E),
                (w[64] = Z),
                (w[65] = $),
                (w[66] = e))
              : (e = w[66]),
            w[67] !== Q || w[68] !== Z)
          ) {
            let e
            ;(w[70] !== Z
              ? ((e = (e) =>
                  (0, a.jsx)(
                    "p",
                    {
                      children: Z
                        ? (0, a.jsx)(h.A, {
                            id: "chatgptConversations.gpts.migration.readiness.disabledAppCombinedHelp",
                            defaultMessage:
                              "{appName} is disabled. After migration, the plugin will stay disabled until your admin enables {appName}.",
                            values: { appName: e.name || e.id },
                          })
                        : (0, a.jsx)(h.A, {
                            id: "chatgptConversations.gpts.migration.readiness.disabledAppHelp",
                            defaultMessage:
                              "{appName} is disabled by your admin. You can migrate, but the plugin will stay disabled until this app is enabled.",
                            values: { appName: e.name || e.id },
                          }),
                    },
                    e.id,
                  )),
                (w[70] = Z),
                (w[71] = e))
              : (e = w[71]),
              (t = Q.map(e)),
              (w[67] = Q),
              (w[68] = Z),
              (w[69] = t))
          } else t = w[69]
          ;(w[72] !== S
            ? ((s = S
                ? (0, a.jsx)("p", {
                    children: (0, a.jsx)(h.A, {
                      id: "chatgptConversations.gpts.migration.readiness.unsupportedActionsHelp",
                      defaultMessage:
                        "Features that use custom actions won\u2019t work in the plugin. You can migrate without them.",
                    }),
                  })
                : null),
              (w[72] = S),
              (w[73] = s))
            : (s = w[73]),
            w[74] !== l || w[75] !== e || w[76] !== t || w[77] !== s
              ? ((n = (0, a.jsxs)("div", {
                  className: "flex flex-col gap-3 wrap-anywhere",
                  role: l,
                  children: [e, t, s],
                })),
                (w[74] = l),
                (w[75] = e),
                (w[76] = t),
                (w[77] = s),
                (w[78] = n))
              : (n = w[78]),
            (i = n))
        } else i = void 0
        if (b.length > 0) {
          let e, i
          ;(w[79] !== E || w[80] !== C
            ? ((e = (e, i) => {
                let t = C?.find((i) => i.file_id === e.resource.id),
                  s = e.resource.name || (t?.file_response_type === "full_file_response" ? t.name : void 0)
                return (0, a.jsx)(
                  "p",
                  {
                    children:
                      !E && s
                        ? (0, a.jsx)(h.A, {
                            id: "chatgptConversations.gpts.migration.readiness.replaceFile",
                            defaultMessage: "{filename} needs to be replaced with a smaller file",
                            values: { filename: s },
                          })
                        : e.message,
                  },
                  i,
                )
              }),
              (w[79] = E),
              (w[80] = C),
              (w[81] = e))
            : (e = w[81]),
            w[82] !== E
              ? ((i = E
                  ? (0, a.jsx)("p", {
                      children: (0, a.jsx)(h.A, {
                        id: "chatgptConversations.gpts.migration.readiness.editingUnavailable",
                        defaultMessage:
                          "This GPT can\u2019t be migrated because of the issues above. GPT editing and publishing are no longer available.",
                      }),
                    })
                  : null),
                (w[82] = E),
                (w[83] = i))
              : (i = w[83]),
            (l = (0, a.jsxs)("div", {
              className: "flex flex-col gap-3 wrap-anywhere",
              role: "alert",
              children: [b.map(e), i],
            })))
        } else if (d && null != T) {
          let e
          ;(w[84] !== Y || w[85] !== D || w[86] !== T || w[87] !== C
            ? ((e = (0, a.jsx)(en, { fileCheck: T, files: C, canOmitOversizedFiles: D, canEdit: Y })),
              (w[84] = Y),
              (w[85] = D),
              (w[86] = T),
              (w[87] = C),
              (w[88] = e))
            : (e = w[88]),
            (l = e))
        }
        ;((w[0] = A),
          (w[1] = W),
          (w[2] = Y),
          (w[3] = P),
          (w[4] = D),
          (w[5] = O),
          (w[6] = M),
          (w[7] = z),
          (w[8] = E),
          (w[9] = I),
          (w[10] = T),
          (w[11] = C),
          (w[12] = S),
          (w[13] = N),
          (w[14] = F),
          (w[15] = B),
          (w[16] = G),
          (w[17] = q),
          (w[18] = j),
          (w[19] = i),
          (w[20] = t),
          (w[21] = n),
          (w[22] = l),
          (w[23] = r),
          (w[24] = o),
          (w[25] = d),
          (w[26] = u),
          (w[27] = c),
          (w[28] = g))
      } else
        ((i = w[19]),
          (t = w[20]),
          (n = w[21]),
          (l = w[22]),
          (r = w[23]),
          (o = w[24]),
          (d = w[25]),
          (u = w[26]),
          (c = w[27]),
          (g = w[28]))
      w[89] !== U || w[90] !== N
        ? ((p =
            U || N
              ? (0, a.jsx)("span", {
                  className: "sr-only",
                  role: "status",
                  children: (0, a.jsx)(h.A, {
                    id: "chatgptConversations.gpts.migration.checkingReadiness",
                    defaultMessage: "Checking migration readiness\u2026",
                  }),
                })
              : null),
          (w[89] = U),
          (w[90] = N),
          (w[91] = p))
        : (p = w[91])
      let L = r === eC.noIssues,
        R = I?.kind === "validation" || d
      w[92] !== l || w[93] !== o || w[94] !== U || w[95] !== L || w[96] !== R
        ? ((f = (0, a.jsx)(ej, {
            label: eC.instructionsAndFiles,
            loading: U,
            positive: L,
            status: o,
            warning: R,
            details: l,
          })),
          (w[92] = l),
          (w[93] = o),
          (w[94] = U),
          (w[95] = L),
          (w[96] = R),
          (w[97] = f))
        : (f = w[97])
      let H = t === eC.noIssues,
        K = u || t === eC.appsUnavailable || t === eC.appsDisabled || S
      w[98] !== i || w[99] !== n || w[100] !== U || w[101] !== H || w[102] !== K
        ? ((m = (0, a.jsx)(ej, { label: eC.apps, loading: U, positive: H, status: n, warning: K, details: i })),
          (w[98] = i),
          (w[99] = n),
          (w[100] = U),
          (w[101] = H),
          (w[102] = K),
          (w[103] = m))
        : (m = w[103])
      let $ = U || N
      w[104] === Symbol.for("react.memo_cache_sentinel")
        ? ((v = ["personal", "private", "enabled", "publish"]), (w[104] = v))
        : (v = w[104])
      let Q = v.includes(c),
        Z = g || "error" === c
      return (
        w[105] !== c
          ? ((_ = (0, a.jsx)(h.A, {
              id: "chatgptConversations.gpts.migration.readiness.sharing.audience_status",
              defaultMessage:
                "{status, select, unavailable {Migration unavailable} error {Couldn\u2019t check sharing} personal {Private plugin} private {No issues found} enabled {Sharing enabled} publish {Publishing enabled} disabled {Sharing disabled} sharedUnavailable {Sharing unavailable} publishUnavailable {Publishing unavailable} publishPrivate {Publishing unavailable} publicBoth {Public sharing unavailable} publicShare {Public sharing unavailable} publicPublish {Public sharing unavailable} publicPrivate {Public sharing unavailable} publicDisabled {Sharing disabled} other {Workspace permissions apply}}",
              values: { status: c },
            })),
            (w[105] = c),
            (w[106] = _))
          : (_ = w[106]),
        w[107] !== c || w[108] !== g
          ? ((b = g
              ? (0, a.jsx)(h.A, {
                  id: "chatgptConversations.gpts.migration.readiness.sharing.audience_help",
                  defaultMessage:
                    "{status, select, sharedUnavailable {This GPT is shared in your workspace, but plugin sharing is disabled. The plugin will start private and can\u2019t be shared with the same people.} publishUnavailable {This GPT is published to your workspace, but publishing plugins to the workspace directory is disabled. You can share the plugin with people or groups instead.} publishPrivate {This GPT is published to your workspace, but plugin sharing and publishing are disabled. The plugin will stay private.} publicBoth {Plugins can\u2019t be shared publicly. Share within your workspace, publish to its plugin directory, or keep it private.} publicShare {Plugins can\u2019t be shared publicly. Share with people or groups in your workspace, or keep it private.} publicPublish {Plugins can\u2019t be shared publicly. Publish to your workspace\u2019s plugin directory or keep it private.} publicDisabled {Your workspace doesn\u2019t allow plugin sharing. The plugin will stay private.} publicPrivate {Plugins can\u2019t be shared publicly. The plugin will stay private.} other {This plugin will remain private. Ask an admin to enable sharing.}}",
                  values: { status: c },
                })
              : void 0),
            (w[107] = c),
            (w[108] = g),
            (w[109] = b))
          : (b = w[109]),
        w[110] !== Q || w[111] !== Z || w[112] !== _ || w[113] !== b || w[114] !== $
          ? ((y = (0, a.jsx)(ej, {
              label: eC.accessAndSharing,
              loading: $,
              positive: Q,
              warning: Z,
              status: _,
              details: b,
            })),
            (w[110] = Q),
            (w[111] = Z),
            (w[112] = _),
            (w[113] = b),
            (w[114] = $),
            (w[115] = y))
          : (y = w[115]),
        w[116] !== y || w[117] !== f || w[118] !== m
          ? ((x = (0, a.jsxs)("dl", {
              className: "flex flex-col divide-y divide-border-subtle text-sm",
              children: [f, m, y],
            })),
            (w[116] = y),
            (w[117] = f),
            (w[118] = m),
            (w[119] = x))
          : (x = w[119]),
        w[120] !== p || w[121] !== x
          ? ((k = (0, a.jsxs)("div", {
              className: "rounded-2xl bg-surface-secondary px-5 select-none",
              children: [p, x],
            })),
            (w[120] = p),
            (w[121] = x),
            (w[122] = k))
          : (k = w[122]),
        k
      )
    }
    function ew(e) {
      return "knowledge_file_too_large" === e.code && "knowledge_file" === e.resource.type
    }
    function ej(e) {
      let i,
        t,
        n,
        l,
        r,
        o,
        d = (0, s.c)(19),
        { label: u, loading: c, positive: g, status: p, warning: f, details: m } = e,
        v = void 0 !== f && f
      d[0] !== u
        ? ((i = (0, a.jsx)("dt", {
            className: "min-w-0 basis-35 text-secondary",
            children: (0, a.jsx)(h.A, { ...u }),
          })),
          (d[0] = u),
          (d[1] = i))
        : (i = d[1])
      let _ = v ? "text-warning" : "text-default"
      return (
        d[2] !== _
          ? ((t = (0, em.A)("flex min-w-0 grow basis-32 items-center justify-end gap-2 text-end", _)),
            (d[2] = _),
            (d[3] = t))
          : (t = d[3]),
        d[4] !== c || d[5] !== g || d[6] !== p || d[7] !== v
          ? ((n = c
              ? (0, a.jsxs)("span", {
                  className: "flex items-center gap-2 motion-safe:animate-pulse",
                  "aria-hidden": !0,
                  children: [
                    (0, a.jsx)("span", { className: "h-5 w-25 rounded-full bg-text/10" }),
                    (0, a.jsx)("span", { className: "size-5 shrink-0 rounded-full bg-text/10" }),
                  ],
                })
              : (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)("span", { className: "min-w-0 wrap-anywhere", children: p }),
                    g && (0, a.jsx)(ev.gL9, { className: "text-success" }),
                    !g && v && (0, a.jsx)(ev.dGN, { className: "text-warning" }),
                    !g && !v && (0, a.jsx)(ev.zOs, { className: "text-secondary" }),
                  ],
                })),
            (d[4] = c),
            (d[5] = g),
            (d[6] = p),
            (d[7] = v),
            (d[8] = n))
          : (n = d[8]),
        d[9] !== t || d[10] !== n
          ? ((l = (0, a.jsx)("dd", { className: t, children: n })), (d[9] = t), (d[10] = n), (d[11] = l))
          : (l = d[11]),
        d[12] !== m || d[13] !== c
          ? ((r =
              c || null == m
                ? null
                : (0, a.jsx)("dd", { className: "w-full border-s border-default ps-3 text-default", children: m })),
            (d[12] = m),
            (d[13] = c),
            (d[14] = r))
          : (r = d[14]),
        d[15] !== i || d[16] !== l || d[17] !== r
          ? ((o = (0, a.jsxs)("div", {
              className: "flex min-w-0 flex-wrap items-center justify-between gap-x-5 gap-y-3 py-5",
              children: [i, l, r],
            })),
            (d[15] = i),
            (d[16] = l),
            (d[17] = r),
            (d[18] = o))
          : (o = d[18]),
        o
      )
    }
    let eC = (0, L.YK)({
      instructionsAndFiles: {
        id: "chatgptConversations.gpts.migration.readiness.instructionsAndFiles",
        defaultMessage: "Instructions and files",
      },
      apps: { id: "chatgptConversations.gpts.migration.readiness.appsAndActions", defaultMessage: "Apps and actions" },
      accessAndSharing: {
        id: "chatgptConversations.gpts.migration.readiness.accessAndSharing",
        defaultMessage: "Access and sharing",
      },
      noIssues: { id: "chatgptConversations.gpts.migration.readiness.noIssues", defaultMessage: "No issues found" },
      needsReview: { id: "chatgptConversations.gpts.migration.readiness.needsReview", defaultMessage: "Needs review" },
      fileCheckFailed: {
        id: "chatgptConversations.gpts.migration.readiness.fileCheckFailed",
        defaultMessage: "Couldn\u2019t check files",
      },
      checkFailed: {
        id: "chatgptConversations.gpts.migration.readiness.checkFailed",
        defaultMessage: "Couldn\u2019t check",
      },
      unsupportedActions: {
        id: "chatgptConversations.gpts.migration.readiness.unsupportedActions",
        defaultMessage: "Unsupported actions",
      },
      appsUnavailable: {
        id: "chatgptConversations.gpts.migration.readiness.appsUnavailable",
        defaultMessage: "Apps unavailable",
      },
      appsDisabled: {
        id: "chatgptConversations.gpts.migration.readiness.appsDisabled",
        defaultMessage: "Apps disabled by admin",
      },
    })
    var eA = t("hfkq"),
      eP = t("iJ7F"),
      eM = t("w8VL")
    let ez = v.Ikc({ action_ids: v.YOg(v.L5J()).nullish().catch(null) }),
      eI = /^(?:asdk_app|connector|templated_apps)_[A-Za-z0-9][A-Za-z0-9_-]*$/
    function eT(e) {
      let i,
        t,
        n,
        o,
        u,
        h,
        v,
        j,
        C,
        A,
        B,
        L,
        R,
        H,
        Q,
        Z,
        J,
        V,
        X,
        ee,
        et,
        ea,
        es,
        en,
        el,
        er,
        eo,
        ed,
        eu,
        ec,
        eg,
        eh = (0, s.c)(148),
        { resource: em, remigration: ev, onClose: e_, onMigratingChange: eb, onMigrated: ey } = e,
        ex = (0, g.gh)(q.u),
        ek = (0, f.A)(),
        ew = (0, m.Zp)(),
        ej = (0, Y.AS)(),
        { accountId: eC, userId: eP } = (0, k.As)()
      eh[0] === Symbol.for("react.memo_cache_sentinel") ? ((i = { preview: !1 }), (eh[0] = i)) : (i = eh[0])
      let { data: eT } = (0, w.YL)(void 0, i),
        eE = (0, Y.Zj)("2160578039"),
        eW = (0, g._U)(O.X, "2513446768")
      eh[1] !== eW ? ((t = eW?.get("disable_gpt_updates", !1)), (eh[1] = eW), (eh[2] = t)) : (t = eh[2])
      let eB = !0 === t,
        eL = (0, g._U)(O.X, "73506792"),
        eR = ep.parse(eL?.value.max_file_bytes),
        eH = (0, g._U)(O.X, "2562735250")?.get("enabled", !1) === !0,
        eK = (0, F.lo)(eT, (0, Y.Zj)("1355972088")),
        e$ = (0, g._U)(O.X, "2826703856")?.get("enable_gpt_fe_controls", !1) === !0,
        eQ = (0, Y.Zj)("782250190")
      eh[3] !== eT || eh[4] !== eC ? ((n = (0, F.o_)(eT, eC)), (eh[3] = eT), (eh[4] = eC), (eh[5] = n)) : (n = eh[5])
      let eZ = n,
        {
          data: eJ,
          isPending: eV,
          isError: eX,
        } = (0, g._U)(x.Jk, eC ?? "", { enabled: null != eC && eZ && (eK || e$) }),
        [e1, e0] = (0, p.useState)(ev ? void 0 : em.gizmo.migrated_plugin_id),
        e2 = (0, g._U)(U.v, `${eC}:${e1}`)
      eh[6] !== em.tools ? ((o = em.tools.some(eO)), (eh[6] = em.tools), (eh[7] = o)) : (o = eh[7])
      let [e4, e3] = (0, p.useState)(o),
        [e5, e8] = (0, p.useState)(!1),
        [e7, e6] = (0, p.useState)(!1),
        [e9, ie] = (0, p.useState)(),
        [ii, it] = (0, p.useState)()
      eh[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = { hasCustomActions: !1, disabledAppIds: [] }), (eh[8] = u))
        : (u = eh[8])
      let [ia, is] = (0, p.useState)(u),
        il = (0, p.useRef)(!1),
        ir = (0, W.T8)({ account: eT, rbacEnabled: e$, permissions: eJ?.permissions, isPending: eV, isError: eX }),
        io =
          eH &&
          (0, W.l5)({
            resource: em,
            account: eT,
            accountId: eC,
            userId: eP,
            enabled: eE,
            allowMigrated: e7,
            remigration: ev,
          }) &&
          (0, F.Jg)(eT, eK, eJ?.permissions),
        id = (0, l.j)({
          queryKey: ["chatgpt-gizmos", "migration-preview", eC, eP, em.gizmo.id, em.gizmo.gizmo_config_id, eR],
          queryFn: async (e) => {
            let { signal: i } = e
            if (null == eC) throw Error("GPT migration requires an account")
            let t = await D.Request.safeGet("/gizmos/{gizmo_id_or_short_url}", {
                parameters: { path: { gizmo_id_or_short_url: em.gizmo.id } },
                additionalHeaders: { "ChatGPT-Account-ID": eC },
                expectedErrorStatuses: [401, 403, 404],
                signal: i,
              }),
              a = t.gizmo.migrated_plugin_id
                ? await ex.queryClient.fetchQuery(
                    (0, eA.d)({ gizmoId: t.gizmo.id, pluginId: t.gizmo.migrated_plugin_id }, eC, eP),
                  )
                : void 0
            i.throwIfAborted()
            let s = a?.deleted_plugin_id && a?.gizmo_config_id ? a : void 0,
              n = s?.gizmo_config_id ?? t.gizmo.gizmo_config_id,
              [l, r] = await Promise.all([
                null == t.gizmo.migrated_plugin_id || null != s
                  ? (async function (e, i, t) {
                      let a = [
                        ...new Set(
                          e.tools.flatMap((e) => {
                            if ("connector" !== e.type) return []
                            let i = ez.safeParse(e.settings)
                            return i.success
                              ? (i.data.action_ids ?? []).filter((e) => "string" == typeof e && eI.test(e))
                              : []
                          }),
                        ),
                      ]
                      if (0 === a.length) return { unavailable: [], disabledByAdmin: [] }
                      let s = (
                          await Promise.all(
                            d()(a, 100).map((e) =>
                              D.Request.safePost("/aip/connectors/batch", {
                                surface: "plugin_management",
                                parameters: { query: { apply_eligibility_filter: !1 } },
                                requestBody: { connector_ids: e, include_actions: !1 },
                                additionalHeaders: { "ChatGPT-Account-ID": i, "OAI-Product-Sku": "CONNECTOR_SETTING" },
                                expectedErrorStatuses: [401, 403, 404],
                                signal: t,
                              }),
                            ),
                          )
                        ).flatMap((e) => e.connectors),
                        n = new Map(s.map((e) => [(0, _.$)(e.id), e]))
                      return {
                        unavailable: a.filter((e) => !n.has((0, _.$)(e))),
                        disabledByAdmin: s.filter((e) => "DISABLED_BY_ADMIN" === e.status),
                      }
                    })(t, eC, i).catch(() => (i.throwIfAborted(), null))
                  : { unavailable: [], disabledByAdmin: [] },
                null == t.gizmo.migrated_plugin_id || null != s
                  ? (async function (e, i, t, a) {
                      let s = { maxFileBytes: a, unavailable: [], unchecked: [] },
                        n = AbortSignal.timeout(1e4),
                        l = AbortSignal.any([t, n]),
                        r = new Map(e.files.map((e) => [e.file_id || e.id, e])),
                        o = new Map(
                          e.files.flatMap((e) =>
                            "full_file_response" === e.file_response_type && null != e.size && e.size > a
                              ? [[e.file_id || e.id, e.name]]
                              : [],
                          ),
                        ),
                        u = e.gizmo.display.profile_pic_id,
                        g = c()([...r.keys(), ...(u ? [u] : [])])
                      for (let c of d()(g, 4))
                        await Promise.all(
                          c.map(async (d) => {
                            t.throwIfAborted()
                            let c = r.get(d),
                              g = c?.file_response_type === "full_file_response" && !!c.file_id,
                              p = d === u
                            if ((null == c || g || s.unchecked.push(d), (!g && !p) || n.aborted)) {
                              ;(g && s.unchecked.push(d), p && (s.profilePicture = { fileId: d, status: "unchecked" }))
                              return
                            }
                            try {
                              let t = await D.Request.safeGet("/files/{file_id}", {
                                parameters: { path: { file_id: d }, query: { gizmo_id: e.gizmo.id } },
                                additionalHeaders: { "ChatGPT-Account-ID": i },
                                expectedErrorStatuses: [401, 403, 404, 408, 429, 500, 502, 503, 504],
                                signal: l,
                              })
                              ;(g && null != t.size && t.size > a && !o.has(d) && o.set(d, t.name || c.name),
                                p &&
                                  (null == t.size || !Number.isFinite(t.size) || t.size < 0
                                    ? (s.profilePicture = { fileId: d, name: t.name || void 0, status: "unchecked" })
                                    : t.size > 5242880 &&
                                      (s.profilePicture = { fileId: d, name: t.name || void 0, status: "tooLarge" })))
                            } catch (i) {
                              t.throwIfAborted()
                              let e = K.FetchError.hasStatus(i, 404) ? "unavailable" : "unchecked"
                              ;(g && s[e].push(d), p && (s.profilePicture = { fileId: d, status: e }))
                            }
                          }),
                        )
                      return (
                        o.size > 0 &&
                          ((s.oversized = Array.from(o, ([e, i]) => ({ fileId: e, name: i || void 0 }))),
                          (s.unavailable = s.unavailable.filter((e) => !o.has(e))),
                          (s.unchecked = s.unchecked.filter((e) => !o.has(e)))),
                        s
                      )
                    })(t, eC, i, eR)
                  : void 0,
              ])
            return { resource: t, remigration: s, configId: n, apps: l, fileCheck: r }
          },
          enabled: io && null == e1 && ("allowed" === ir || e7 || null != e9),
          retry: !1,
          staleTime: 0,
          refetchOnWindowFocus: !1,
        }),
        { data: iu, isFetching: ic, isError: ig, error: ip, refetch: ih } = (0, r.I)(id),
        im = e7 || (iu?.resource.gizmo.migrated_plugin_id != null && !iu.remigration),
        iv = io && ("allowed" === ir || im)
      eh[9] !== iu || eh[10] !== e4
        ? ((h = e4 || iu?.resource.tools.some(eY) === !0), (eh[9] = iu), (eh[10] = e4), (eh[11] = h))
        : (h = eh[11])
      let i_ = h
      if (eh[12] !== ig || eh[13] !== ic || eh[14] !== e5 || eh[15] !== iu || eh[16] !== ip) {
        if (ic && !e5) v = { status: "loading" }
        else if (ig) {
          let e = ei(ip)
          v = { status: "error", httpStatus: "request" === e.kind ? e.status : void 0 }
        } else v = null == iu ? { status: "loading" } : { status: "ready", apps: iu.apps }
        ;((j = eU(v)),
          (eh[12] = ig),
          (eh[13] = ic),
          (eh[14] = e5),
          (eh[15] = iu),
          (eh[16] = ip),
          (eh[17] = v),
          (eh[18] = j))
      } else ((v = eh[17]), (j = eh[18]))
      let { appsChecked: ib, appsAllowMigration: iy, hasUnavailableApps: ix } = j,
        ik = iu?.configId,
        iw = iu?.fileCheck
      eh[19] !== iw?.oversized ? ((C = iw?.oversized ?? []), (eh[19] = iw?.oversized), (eh[20] = C)) : (C = eh[20])
      let ij = C
      eh[21] !== iu?.apps
        ? ((A = iu?.apps ?? { unavailable: [], disabledByAdmin: [] }), (eh[21] = iu?.apps), (eh[22] = A))
        : (A = eh[22])
      let { unavailable: iC, disabledByAdmin: iA } = A,
        iP = ii?.gizmoId === em.gizmo.id && ii.accountId === eC && ii.userId === eP && ii.configId === ik ? ii : void 0
      eh[23] !== iP?.fileIds ? ((B = iP?.fileIds ?? []), (eh[23] = iP?.fileIds), (eh[24] = B)) : (B = eh[24])
      let iM = B
      eh[25] !== ig ||
      eh[26] !== ia ||
      eh[27] !== iA ||
      eh[28] !== e9?.kind ||
      eh[29] !== i_ ||
      eh[30] !== iP ||
      eh[31] !== iC
        ? ((L =
            e9?.kind === "request" &&
            (ig ||
              iC.some((e) => !iP?.appIds.includes(e)) ||
              (i_ && !ia.hasCustomActions) ||
              iA.some((e) => !ia.disabledAppIds.includes(e.id)))),
          (eh[25] = ig),
          (eh[26] = ia),
          (eh[27] = iA),
          (eh[28] = e9?.kind),
          (eh[29] = i_),
          (eh[30] = iP),
          (eh[31] = iC),
          (eh[32] = L))
        : (L = eh[32])
      let iz = L,
        iI = iu?.resource.gizmo,
        iT = iI?.share_recipient === "link" || iI?.share_recipient === "marketplace",
        iS = eQ && eZ && iI?.workspace_id === eC && iI.author.user_id === eT.account_user_id,
        iN = iI?.gizmo_config_id
      ;(eh[33] !== eC || eh[34] !== em.gizmo.id || eh[35] !== iN || eh[36] !== eP
        ? ((R = ["chatgpt-gizmos", "migration-sharing-capabilities", eC, eP, em.gizmo.id, iN]),
          (eh[33] = eC),
          (eh[34] = em.gizmo.id),
          (eh[35] = iN),
          (eh[36] = eP),
          (eh[37] = R))
        : (R = eh[37]),
        eh[38] !== eC || eh[39] !== em.gizmo.id
          ? ((H = (e) => {
              let { signal: i } = e
              if (null == eC) throw Error("Plugin sharing capabilities require an account")
              return D.Request.safeGet("/gizmos/{gizmo_id}/export/plugin/capabilities", {
                parameters: { path: { gizmo_id: em.gizmo.id } },
                additionalHeaders: { "ChatGPT-Account-ID": eC },
                expectedErrorStatuses: [401, 403, 404],
                signal: i,
              })
            }),
            (eh[38] = eC),
            (eh[39] = em.gizmo.id),
            (eh[40] = H))
          : (H = eh[40]))
      let iF = iv && null == e1 && iS
      eh[41] !== R || eh[42] !== H || eh[43] !== iF
        ? ((Q = { queryKey: R, queryFn: H, enabled: iF, retry: !1, staleTime: 0, refetchOnWindowFocus: !1 }),
          (eh[41] = R),
          (eh[42] = H),
          (eh[43] = iF),
          (eh[44] = Q))
        : (Q = eh[44])
      let { data: iG, isError: iq, isFetching: iY } = (0, r.I)(Q),
        iO = iv && null == e1 && iS && !iq && !iY && iG?.workspace_id === eC
      eh[45] !== iO || eh[46] !== iG
        ? ((Z = iO && iG ? iG.sharing.allowed_modes : []), (eh[45] = iO), (eh[46] = iG), (eh[47] = Z))
        : (Z = eh[47])
      let iD = Z
      ;(iv &&
        "ready" === v.status &&
        null != iu &&
        (0, W.l2)({
          resource: iu.resource,
          remigration: iu.remigration,
          account: eT,
          accountId: eC,
          userId: eP,
          enabled: eE,
          allowMigrated: e7,
          gptPermission: ir,
        }) &&
        (J = iu.resource.gizmo.author.user_id === (eT?.structure === "personal" ? eP : eT?.account_user_id)),
        eh[48] !== ik || eh[49] !== e9 || eh[50] !== ij || eh[51] !== iM.length
          ? ((V = (iM.length > 0 || ij.length > 0) && !!ik && (null == e9 || null != $(e9))),
            (eh[48] = ik),
            (eh[49] = e9),
            (eh[50] = ij),
            (eh[51] = iM.length),
            (eh[52] = V))
          : (V = eh[52]))
      let iE = V,
        iU = ix && !!ik && (null == e9 || iz || iE),
        iW = ib && (iE || iU)
      eh[53] !== e_
        ? ((X = () => {
            il.current || e_()
          }),
          (eh[53] = e_),
          (eh[54] = X))
        : (X = eh[54])
      let iB = X
      eh[55] !== ew || eh[56] !== e_ || eh[57] !== ey
        ? ((ee = (e) => {
            ;(e_(), null != ey ? ey(e) : (0, I.Uz)(e, ew))
          }),
          (eh[55] = ew),
          (eh[56] = e_),
          (eh[57] = ey),
          (eh[58] = ee))
        : (ee = eh[58])
      let iL = ee
      eh[59] !== eC ||
      eh[60] !== iy ||
      eh[61] !== iv ||
      eh[62] !== iW ||
      eh[63] !== iU ||
      eh[64] !== ik ||
      eh[65] !== iA ||
      eh[66] !== e9 ||
      eh[67] !== i_ ||
      eh[68] !== ek ||
      eh[69] !== e7 ||
      eh[70] !== eb ||
      eh[71] !== iL ||
      eh[72] !== ij ||
      eh[73] !== e1 ||
      eh[74] !== iu?.remigration?.deleted_plugin_id ||
      eh[75] !== iw ||
      eh[76] !== id ||
      eh[77] !== iM ||
      eh[78] !== em.gizmo.id ||
      eh[79] !== ex ||
      eh[80] !== is ||
      eh[81] !== ie ||
      eh[82] !== e3 ||
      eh[83] !== e8 ||
      eh[84] !== e6 ||
      eh[85] !== it ||
      eh[86] !== e0 ||
      eh[87] !== ej ||
      eh[88] !== iC ||
      eh[89] !== eP
        ? ((et = (e) => {
            let i,
              t = void 0 !== e && e
            if (il.current || null != e1 || !iv || (!iy && !iU && null == e9) || (t && !iW)) return
            let a =
                t && null != eC && ik
                  ? {
                      accountId: eC,
                      userId: eP,
                      gizmoId: em.gizmo.id,
                      configId: ik,
                      fileIds: c()([...iM, ...ij.map(eq)]),
                      appIds: iC,
                    }
                  : void 0,
              s = () => ex.get(y.chatGptAuthenticatedAccountId$) === eC && ex.get(y.chatGptAuthenticatedUserId$) === eP
            ;((il.current = !0),
              e8(!0),
              eb?.(!0),
              ie(void 0),
              it(a),
              is({ hasCustomActions: i_, disabledAppIds: iA.map(eG) }),
              ex.queryClient
                .fetchQuery(id)
                .catch(eF)
                .then(async (e) => {
                  if (null == e) return
                  let { resource: t, apps: n, fileCheck: l } = e
                  if (e.remigration?.deleted_plugin_id !== iu?.remigration?.deleted_plugin_id) return
                  let r = ex.queryClient.getQueryData(["accounts", "check"])?.accounts?.find((e) => e.id === eC)
                  if (null == eC) return void ie({ kind: "request", status: 403 })
                  let o = ej.getDynamicConfig("2826703856").get("enable_gpt_fe_controls", !1),
                    d = ex.query.getData(x.Jk, eC)
                  if (
                    r?.structure === "workspace" &&
                    ((o && (null == t.gizmo.migrated_plugin_id || null != e.remigration)) ||
                      (0, F.lo)(r, ej.checkGate("1355972088")))
                  )
                    try {
                      ;(await ex.query.cancel(x.Jk, eC),
                        await (0, b.ym)(eC),
                        (d = await ex.queryClient.fetchQuery({
                          ...ex.query.getOptions(x.Jk, eC),
                          queryFn: (e) => {
                            let { signal: i } = e
                            return (0, b.A2)(ex, eC, i, !0)
                          },
                          staleTime: 0,
                        })))
                    } catch {
                      ie({ kind: "request", status: 403 })
                      return
                    }
                  if (
                    !s() ||
                    !ej.checkGate("2160578039") ||
                    !ej.getDynamicConfig("2562735250").get("enabled", !1) ||
                    !(0, F.Jg)(r, ej.checkGate("1355972088"), d?.permissions)
                  )
                    return void ie({ kind: "request", status: 403 })
                  let u = e.remigration ? void 0 : t.gizmo.migrated_plugin_id
                  if (null == u) {
                    if (null != a && e.configId !== a.configId) {
                      ;(it(void 0),
                        ie({ kind: "request", status: 409, errorCode: "gpt_plugin_migration_source_changed" }))
                      return
                    }
                    if (
                      !(0, W.l2)({
                        resource: t,
                        remigration: e.remigration,
                        account: r,
                        accountId: eC,
                        userId: eP,
                        enabled: !0,
                        gptPermission: (0, W.T8)({
                          account: r,
                          rbacEnabled: ej.getDynamicConfig("2826703856").get("enable_gpt_fe_controls", !1),
                          permissions: d?.permissions,
                          isPending: !1,
                          isError: !1,
                        }),
                      })
                    )
                      return void ie({ kind: "request", status: 403 })
                    if (null == n) return
                    let i = a?.fileIds ?? [],
                      s = iw?.profilePicture
                    if (
                      l?.oversized?.some((e) => !i.includes(e.fileId)) ||
                      (null != l &&
                        (l.unavailable.some((e) => !i.includes(e) && !iw?.unavailable.includes(e)) ||
                          l.unchecked.some((e) => !i.includes(e) && !iw?.unchecked.includes(e)) ||
                          (null != l.profilePicture &&
                            (l.profilePicture.fileId !== s?.fileId || l.profilePicture.status !== s?.status)))) ||
                      (null != a && it((a = { ...a, appIds: a.appIds.filter((e) => n.unavailable.includes(e)) })),
                      n.unavailable.some((e) => !a?.appIds.includes(e)) ||
                        n.disabledByAdmin.some((e) => !iA.some((i) => i.id === e.id)))
                    )
                      return
                    if (!i_ && t.tools.some(eN)) return void e3(!0)
                  }
                  if (null == u || e7) {
                    if (!e.configId) throw Error("Missing published GPT configuration for migration")
                    i = e.configId
                    let l = a?.appIds.filter((e) => n?.unavailable.includes(e)),
                      r = (a?.fileIds.length ?? 0) > 0 || (l?.length ?? 0) > 0,
                      o = await D.Request.safePost("/gizmos/{gizmo_id}/migrate/plugin", {
                        parameters: {
                          path: { gizmo_id: t.gizmo.id },
                          query: r
                            ? {
                                skip_incompatible_configs: !0,
                                skip_file_ids: a?.fileIds.length ? a.fileIds : void 0,
                                skip_app_ids: l?.length ? l : void 0,
                              }
                            : void 0,
                        },
                        requestBody: {
                          gizmo_config_id: e.configId,
                          deleted_plugin_id: e.remigration?.deleted_plugin_id,
                        },
                        expectedErrorStatuses: [400, 401, 403, 404, 409, 502],
                      })
                    if (((u = o.plugin_id), !s())) return
                    ;(ex.set(U.v, `${eC}:${u}`, {
                      failedFiles: o.failed_files ?? [],
                      files: t.files,
                      skippedFiles: o.skipped_files?.map(eS) ?? [],
                    }),
                      null != o.skipped_files &&
                        o.skipped_files.length > 0 &&
                        ex.get(M.Id).warning(ek.formatMessage(eM.o.description, { count: o.skipped_files.length })),
                      e6(!1))
                  }
                  if (!s()) return
                  let c = { ...t, gizmo: { ...t.gizmo, migrated_plugin_id: u } }
                  ;(ex.queryClient.setQueriesData({ queryKey: ["chatgpt-gizmos", "detail"] }, (e) =>
                    e?.gizmo.id === t.gizmo.id ? c : e,
                  ),
                    ex.queryClient.setQueryData(["chatgpt-gizmos", "detail", t.gizmo.id], c))
                  try {
                    ;(await D.Request.safePost("/ps/plugins/{plugin_id}/install", {
                      surface: "plugin_management",
                      parameters: { path: { plugin_id: u } },
                      additionalHeaders: { ...(0, T.Ac)(), "ChatGPT-Account-ID": eC },
                      expectedErrorStatuses: [400, 401, 403, 404, 409],
                    }),
                      s() && (0, z.jg)(ex, N.h4, u))
                  } catch {
                    s() &&
                      ex
                        .get(M.Id)
                        .warning(
                          ek.formatMessage({
                            id: "chatgptConversations.gpts.migration.installFailed",
                            defaultMessage:
                              "Your plugin was migrated, but couldn\u2019t be installed. You can try installing it from its page.",
                          }),
                        )
                  }
                  if (!s()) return
                  ;((0, S.lA)((e) => (0, G.y)(ex.queryClient, e), !0), e0(u))
                  let g = ex.get(U.v, `${eC}:${u}`)
                  ;(g?.failedFiles.length || iL(u), ex.queryClient.invalidateQueries({ queryKey: ["chatgpt-gizmos"] }))
                })
                .catch((e) => {
                  if (s()) {
                    let t = ei(e),
                      s = $(t)
                    ;(null != eC && null != i && null != s
                      ? it({
                          accountId: eC,
                          userId: eP,
                          gizmoId: em.gizmo.id,
                          configId: i,
                          fileIds: [...new Set([...(a?.fileIds ?? []), ...s])],
                          appIds: a?.appIds ?? [],
                        })
                      : it(a),
                      "request" === t.kind && "gpt_plugin_migration_editor_access_failed" === t.errorCode && e6(!0),
                      ie(t),
                      null != i && ex.queryClient.invalidateQueries({ queryKey: id.queryKey }))
                  }
                })
                .finally(() => {
                  ;((il.current = !1), e8(!1), eb?.(!1))
                }))
          }),
          (eh[59] = eC),
          (eh[60] = iy),
          (eh[61] = iv),
          (eh[62] = iW),
          (eh[63] = iU),
          (eh[64] = ik),
          (eh[65] = iA),
          (eh[66] = e9),
          (eh[67] = i_),
          (eh[68] = ek),
          (eh[69] = e7),
          (eh[70] = eb),
          (eh[71] = iL),
          (eh[72] = ij),
          (eh[73] = e1),
          (eh[74] = iu?.remigration?.deleted_plugin_id),
          (eh[75] = iw),
          (eh[76] = id),
          (eh[77] = iM),
          (eh[78] = em.gizmo.id),
          (eh[79] = ex),
          (eh[80] = is),
          (eh[81] = ie),
          (eh[82] = e3),
          (eh[83] = e8),
          (eh[84] = e6),
          (eh[85] = it),
          (eh[86] = e0),
          (eh[87] = ej),
          (eh[88] = iC),
          (eh[89] = eP),
          (eh[90] = et))
        : (et = eh[90])
      let iR = et
      eh[91] !== iI
        ? ((ea = (function (e) {
            if (null != e)
              return "link" === e.share_recipient || "marketplace" === e.share_recipient
                ? "public"
                : "workspace" === e.share_recipient
                  ? "published"
                  : (e.sharing?.subjects.length ?? 0) > 0 ||
                      (null != e.share_recipient && "private" !== e.share_recipient)
                    ? "shared"
                    : "private" === e.share_recipient
                      ? "private"
                      : void 0
          })(iI)),
          (eh[91] = iI),
          (eh[92] = ea))
        : (ea = eh[92])
      let iH = iv || null != e9 ? v : void 0,
        iK = im ? "allowed" : ir
      ;(eh[93] !== iD ? ((es = iD.includes("workspace_directory")), (eh[93] = iD), (eh[94] = es)) : (es = eh[94]),
        eh[95] !== iD
          ? ((en = iD.includes("users_and_groups") || iD.includes("workspace_link")), (eh[95] = iD), (eh[96] = en))
          : (en = eh[96]))
      let i$ = e2?.failedFiles,
        iQ = e2?.skippedFiles,
        iZ = iz ? void 0 : e9,
        iJ = e2?.files ?? iu?.resource.files,
        iV = em.gizmo.display.name
      eh[97] !== iD ? ((el = iD.includes("private")), (eh[97] = iD), (eh[98] = el)) : (el = eh[98])
      let iX = iS && iY
      eh[99] !== iL || eh[100] !== e1
        ? ((er = null != e1 ? (0, a.jsx)(ef.lK, { onOpen: () => iL(e1) }) : void 0),
          (eh[99] = iL),
          (eh[100] = e1),
          (eh[101] = er))
        : (er = eh[101])
      let i1 = iS && (iq || (!iY && iG?.workspace_id !== eC)),
        i0 = iT && !ig && !ic && iI?.current_user_permission != null && (!iS || iO)
      return (
        eh[102] !== ih ? ((eo = () => void ih()), (eh[102] = ih), (eh[103] = eo)) : (eo = eh[103]),
        eh[104] !== eT?.structure ||
        eh[105] !== v.status ||
        eh[106] !== iB ||
        eh[107] !== eB ||
        eh[108] !== e$ ||
        eh[109] !== em.gizmo.id ||
        eh[110] !== iI ||
        eh[111] !== eJ?.permissions
          ? ((ed =
              "ready" === v.status &&
              !eB &&
              iI?.current_user_permission?.can_write &&
              (!e$ || eT?.structure === "personal" || eJ?.permissions?.includes("chatgpt.workspace.gpt.crud")) &&
              !iI.migrated_plugin_id
                ? (e) => {
                    il.current ||
                      (iB(),
                      (0, P.PQ)({
                        event: e,
                        href: `${(0, E.K)("/gpts/editor")}/${encodeURIComponent(em.gizmo.id)}`,
                        initiator: "open_in_browser_bridge",
                        openTarget: "external-browser",
                      }))
                  }
                : void 0),
            (eh[104] = eT?.structure),
            (eh[105] = v.status),
            (eh[106] = iB),
            (eh[107] = eB),
            (eh[108] = e$),
            (eh[109] = em.gizmo.id),
            (eh[110] = iI),
            (eh[111] = eJ?.permissions),
            (eh[112] = ed))
          : (ed = eh[112]),
        eh[113] !== iR ? ((eu = () => iR()), (eh[113] = iR), (eh[114] = eu)) : (eu = eh[114]),
        eh[115] !== iW || eh[116] !== iR
          ? ((ec = iW ? () => iR(!0) : void 0), (eh[115] = iW), (eh[116] = iR), (eh[117] = ec))
          : (ec = eh[117]),
        eh[118] !== iv ||
        eh[119] !== iE ||
        eh[120] !== iB ||
        eh[121] !== eB ||
        eh[122] !== i_ ||
        eh[123] !== J ||
        eh[124] !== e5 ||
        eh[125] !== eZ ||
        eh[126] !== e1 ||
        eh[127] !== iw ||
        eh[128] !== em.gizmo.display.name ||
        eh[129] !== ea ||
        eh[130] !== iH ||
        eh[131] !== iK ||
        eh[132] !== es ||
        eh[133] !== en ||
        eh[134] !== i$ ||
        eh[135] !== iQ ||
        eh[136] !== iZ ||
        eh[137] !== iJ ||
        eh[138] !== el ||
        eh[139] !== iX ||
        eh[140] !== er ||
        eh[141] !== i1 ||
        eh[142] !== i0 ||
        eh[143] !== eo ||
        eh[144] !== ed ||
        eh[145] !== eu ||
        eh[146] !== ec
          ? ((eg = (0, a.jsx)(eD, {
              sourceAudience: ea,
              appCheck: iH,
              canMigrate: iv,
              gptPermission: iK,
              canPublishPlugin: es,
              canSharePlugin: en,
              failedFiles: i$,
              skippedFiles: iQ,
              failure: iZ,
              fileCheck: iw,
              files: iJ,
              gizmoName: iV,
              hasCustomActions: i_,
              sharingChecked: el,
              editingDisabled: eB,
              isCheckingSharing: iX,
              isGptOwner: J,
              isMigrating: e5,
              isWorkspaceAccount: eZ,
              pluginAction: er,
              pluginId: e1,
              sharingCheckFailed: i1,
              showPublicSharingNote: i0,
              onCheckApps: eo,
              onClose: iB,
              onEdit: ed,
              onMigrate: eu,
              hasFileOmissions: iE,
              onMigrateAnyway: ec,
            })),
            (eh[118] = iv),
            (eh[119] = iE),
            (eh[120] = iB),
            (eh[121] = eB),
            (eh[122] = i_),
            (eh[123] = J),
            (eh[124] = e5),
            (eh[125] = eZ),
            (eh[126] = e1),
            (eh[127] = iw),
            (eh[128] = em.gizmo.display.name),
            (eh[129] = ea),
            (eh[130] = iH),
            (eh[131] = iK),
            (eh[132] = es),
            (eh[133] = en),
            (eh[134] = i$),
            (eh[135] = iQ),
            (eh[136] = iZ),
            (eh[137] = iJ),
            (eh[138] = el),
            (eh[139] = iX),
            (eh[140] = er),
            (eh[141] = i1),
            (eh[142] = i0),
            (eh[143] = eo),
            (eh[144] = ed),
            (eh[145] = eu),
            (eh[146] = ec),
            (eh[147] = eg))
          : (eg = eh[147]),
        eg
      )
    }
    function eS(e) {
      return { fileId: e.file_id }
    }
    function eN(e) {
      return "plugins_prototype" === e.type
    }
    function eF() {}
    function eG(e) {
      return e.id
    }
    function eq(e) {
      return e.fileId
    }
    function eY(e) {
      return "plugins_prototype" === e.type
    }
    function eO(e) {
      return "plugins_prototype" === e.type
    }
    function eD(e) {
      let i,
        t,
        l,
        r,
        o,
        d,
        u,
        c,
        g,
        p,
        f,
        m,
        v,
        _,
        b,
        y,
        x,
        k,
        w,
        P,
        M,
        z,
        I,
        T,
        S,
        N,
        F,
        G = (0, s.c)(157),
        {
          sourceAudience: q,
          appCheck: Y,
          canMigrate: O,
          gptPermission: D,
          canPublishPlugin: E,
          canSharePlugin: U,
          failedFiles: W,
          skippedFiles: L,
          failure: R,
          fileCheck: H,
          files: K,
          gizmoName: Q,
          hasCustomActions: Z,
          hasFileOmissions: J,
          isCheckingSharing: V,
          isGptOwner: X,
          isMigrating: ee,
          isWorkspaceAccount: ei,
          modal: ea,
          pluginAction: es,
          pluginId: el,
          portalContainer: er,
          sharingCheckFailed: eo,
          sharingChecked: ed,
          editingDisabled: eu,
          showPublicSharingNote: ec,
          onCheckApps: eg,
          onClose: ep,
          onMigrate: ef,
          onMigrateAnyway: em,
          onEdit: ev,
        } = e,
        e_ = void 0 === D ? "allowed" : D,
        eb = void 0 !== E && E,
        ey = void 0 !== U && U,
        ex = void 0 !== V && V,
        ew = void 0 !== ei && ei,
        ej = void 0 !== eo && eo,
        eC = void 0 !== ed && ed,
        eA = void 0 !== eu && eu
      G[0] !== Q ? ((i = Q.trim()), (G[0] = Q), (G[1] = i)) : (i = G[1])
      let eM = i
      G[2] !== K || G[3] !== L
        ? ((t = L?.map((e) => {
            let { fileId: i } = e,
              t = K?.find((e) => (e.file_id || e.id) === i)
            return (t?.file_response_type === "full_file_response" && t.name) || i
          })),
          (G[2] = K),
          (G[3] = L),
          (G[4] = t))
        : (t = G[4])
      let ez = t
      G[5] !== Y ? ((l = eU(Y)), (G[5] = Y), (G[6] = l)) : (l = G[6])
      let { appsChecked: eI, appsAllowMigration: eT, hasUnavailableApps: eS } = l,
        eN = null == el && null != em
      G[7] !== eN || G[8] !== R ? ((r = eN && null != $(R)), (G[7] = eN), (G[8] = R), (G[9] = r)) : (r = G[9])
      let eF = r,
        eG = eN && eS && (null == R || eF),
        eq = (H?.oversized?.length ?? 0) > 0,
        eY = eN && eq,
        eO = eF || eY || (eN && void 0 !== J && J),
        eD = eO || eG
      G[10] !== R
        ? ((o =
            null != R && "request" !== R.kind && (null == R.status || 400 === R.status) && R.issues.every(eE)
              ? R.issues
              : []),
          (G[10] = R),
          (G[11] = o))
        : (o = G[11])
      let eW = o,
        eB = Y?.status === "ready",
        eL = Y?.status === "error",
        eR = null == el && (eL || (eB && null == Y.apps))
      if (null == el && null != R && (0 === eW.length || eF)) {
        let e
        ;(G[12] !== eF || G[13] !== eA || G[14] !== R || G[15] !== K
          ? ((e = et(R, K, eA, eF)), (G[12] = eF), (G[13] = eA), (G[14] = R), (G[15] = K), (G[16] = e))
          : (e = G[16]),
          (d = e))
      } else if (eL) {
        let e
        ;(G[17] !== Y.httpStatus
          ? ((e = et({ kind: "preview", status: Y.httpStatus })), (G[17] = Y.httpStatus), (G[18] = e))
          : (e = G[18]),
          (d = e))
      }
      let eH = null != d
      if (null != d) u = d.title
      else if (null != el) {
        let e
        ;(G[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "chatgptConversations.gpts.migration.ready",
              defaultMessage: "Your plugin is ready",
            })),
            (G[19] = e))
          : (e = G[19]),
          (u = e))
      } else if (eM) {
        let e
        ;(G[20] !== eM
          ? ((e = (0, a.jsx)(h.A, {
              id: "chatgptConversations.gpts.migration.title",
              defaultMessage: "Migrate {gptName}",
              values: { gptName: eM },
            })),
            (G[20] = eM),
            (G[21] = e))
          : (e = G[21]),
          (u = e))
      } else {
        let e
        ;(G[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "chatgptConversations.gpts.migration.untitledTitle",
              defaultMessage: "Migrate Untitled GPT",
            })),
            (G[22] = e))
          : (e = G[22]),
          (u = e))
      }
      if (null != el || ee || "allowed" === e_)
        if (null != d) c = d.description
        else if (null != el) {
          let e
          ;(G[25] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.successReviewDescription",
                defaultMessage: "Open your plugin to review it",
              })),
              (G[25] = e))
            : (e = G[25]),
            (c = e))
        } else if (O || ee || null != R)
          if (ew)
            if (!1 === X) {
              let e
              ;(G[28] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(h.A, {
                    id: "chatgptConversations.gpts.migration.adminDescription.editingLocked",
                    defaultMessage:
                      "Turn this GPT into a plugin using its instructions and knowledge files. It starts private. The GPT\u2019s owner will own the plugin, and you\u2019ll also have edit access. You can manage sharing afterward, within your workspace\u2019s permissions. Once migrated, the original GPT can no longer be edited. You can make future updates to the plugin.",
                  })),
                  (G[28] = e))
                : (e = G[28]),
                (c = e))
            } else {
              let e
              ;(G[29] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(h.A, {
                    id: "chatgptConversations.gpts.migration.description.editingLocked",
                    defaultMessage:
                      "Turn this GPT into a plugin using its instructions and knowledge files. It starts private. You can manage sharing afterward, within your workspace\u2019s permissions. Once migrated, the original GPT can no longer be edited. You can make future updates to the plugin.",
                  })),
                  (G[29] = e))
                : (e = G[29]),
                (c = e))
            }
          else {
            let e
            ;(G[27] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(h.A, {
                  id: "chatgptConversations.gpts.migration.nonWorkspaceDescription.editingLocked",
                  defaultMessage:
                    "Turn this GPT into a plugin using its instructions and knowledge files. It starts private. Once migrated, the original GPT can no longer be edited. You can make future updates to the plugin.",
                })),
                (G[27] = e))
              : (e = G[27]),
              (c = e))
          }
        else {
          let e
          ;(G[26] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "chatgptConversations.gpts.migration.unavailable",
                defaultMessage:
                  "Migration isn't available for this GPT. Check that the GPT is saved and that you have permission to use plugins",
              })),
              (G[26] = e))
            : (e = G[26]),
            (c = e))
        }
      else {
        let e
        ;(G[23] !== e_ ? ((e = (0, a.jsx)(eh.M, { permission: e_ })), (G[23] = e_), (G[24] = e)) : (e = G[24]), (c = e))
      }
      let eK = null != ev && !eA,
        e$ = eq && !eH
      if (
        G[30] !== eK ||
        G[31] !== eF ||
        G[32] !== R ||
        G[33] !== eS ||
        G[34] !== eH ||
        G[35] !== e$ ||
        G[36] !== eW ||
        G[37] !== el ||
        G[38] !== eB
      )
        ((g =
          null == el &&
          eB &&
          !eF &&
          (e$ || eW.length > 0 || (((R?.kind === "validation" && 400 === R.status) || (!eH && eS)) && eK))),
          (G[30] = eK),
          (G[31] = eF),
          (G[32] = R),
          (G[33] = eS),
          (G[34] = eH),
          (G[35] = e$),
          (G[36] = eW),
          (G[37] = el),
          (G[38] = eB),
          (G[39] = g))
      else g = G[39]
      let eQ = g,
        eZ = ee || !O
      if (eR) {
        let e,
          i,
          t = ee || null == eg
        ;(G[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "chatgptConversations.gpts.migration.checkAppsAgain",
              defaultMessage: "Check again",
            })),
            (G[40] = e))
          : (e = G[40]),
          G[41] !== eg || G[42] !== t
            ? ((i = (0, a.jsx)(j.$, {
                className: "w-full",
                color: "primary",
                size: "promotionalAction",
                type: "button",
                disabled: t,
                onClick: eg,
                children: e,
              })),
              (G[41] = eg),
              (G[42] = t),
              (G[43] = i))
            : (i = G[43]),
          (p = i))
      } else if (eQ) {
        let e,
          i,
          t = ee || !eK
        ;(G[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, { id: "chatgptConversations.gpts.migration.editGpt", defaultMessage: "Edit GPT" })),
            (G[44] = e))
          : (e = G[44]),
          G[45] !== ev || G[46] !== t
            ? ((i = (0, a.jsx)(j.$, {
                className: "w-full",
                color: "primary",
                size: "promotionalAction",
                type: "button",
                disabled: t,
                onClick: ev,
                children: e,
              })),
              (G[45] = ev),
              (G[46] = t),
              (G[47] = i))
            : (i = G[47]),
          (p = i))
      } else if (eH || eF) {
        let e,
          i,
          t = eZ || !eI
        ;(G[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "chatgptConversations.gpts.migration.recovery.retry",
              defaultMessage: "Try again",
            })),
            (G[48] = e))
          : (e = G[48]),
          G[49] !== t
            ? ((i = (0, a.jsx)(j.$, {
                className: "w-full",
                color: "primary",
                size: "promotionalAction",
                type: "submit",
                disabled: t,
                children: e,
              })),
              (G[49] = t),
              (G[50] = i))
            : (i = G[50]),
          (p = i))
      } else if (null != el) p = es
      else {
        let e,
          i,
          t = !O || !eT || eq || eW.length > 0
        ;(G[51] !== ee
          ? ((e = ee
              ? (0, a.jsx)(h.A, {
                  id: "chatgptConversations.gpts.migration.migratingLabel",
                  defaultMessage: "Migrating",
                })
              : (0, a.jsx)(h.A, {
                  id: "chatgptConversations.gpts.migration.confirm",
                  defaultMessage: "Migrate to plugin",
                })),
            (G[51] = ee),
            (G[52] = e))
          : (e = G[52]),
          G[53] !== ee || G[54] !== t || G[55] !== e
            ? ((i = (0, a.jsx)(j.$, {
                className: "w-full",
                color: "primary",
                size: "promotionalAction",
                disabled: t,
                loading: ee,
                type: "submit",
                children: e,
              })),
              (G[53] = ee),
              (G[54] = t),
              (G[55] = e),
              (G[56] = i))
            : (i = G[56]),
          (p = i))
      }
      let eJ = !ee
      ;(G[57] !== ee || G[58] !== ep
        ? ((f = (e) => {
            e || ee || ep()
          }),
          (G[57] = ee),
          (G[58] = ep),
          (G[59] = f))
        : (f = G[59]),
        G[60] !== eT ||
        G[61] !== eI ||
        G[62] !== eF ||
        G[63] !== eH ||
        G[64] !== eZ ||
        G[65] !== e$ ||
        G[66] !== ef ||
        G[67] !== eW ||
        G[68] !== el ||
        G[69] !== eQ
          ? ((m = (e) => {
              ;(e.preventDefault(),
                !eZ && (eT || (eH && eI)) && !eQ && !e$ && (0 === eW.length || eF) && null == el && ef())
            }),
            (G[60] = eT),
            (G[61] = eI),
            (G[62] = eF),
            (G[63] = eH),
            (G[64] = eZ),
            (G[65] = e$),
            (G[66] = ef),
            (G[67] = eW),
            (G[68] = el),
            (G[69] = eQ),
            (G[70] = m))
          : (m = G[70]),
        G[71] !== u
          ? ((v = (0, a.jsx)(C.L3, {
              className: "text-center text-heading-lg leading-7 font-semibold wrap-anywhere select-none",
              children: u,
            })),
            (G[71] = u),
            (G[72] = v))
          : (v = G[72]))
      let eV = null == c ? "sr-only" : "text-center text-sm leading-5 text-secondary select-none",
        eX = eH ? "alert" : void 0
      return (
        G[73] !== c ? ((_ = (0, a.jsx)("div", { children: c })), (G[73] = c), (G[74] = _)) : (_ = G[74]),
        G[75] !== eV || G[76] !== eX || G[77] !== _
          ? ((b = (0, a.jsx)(C.rr, { asChild: !0, className: eV, "aria-live": "polite", role: eX, children: _ })),
            (G[75] = eV),
            (G[76] = eX),
            (G[77] = _),
            (G[78] = b))
          : (b = G[78]),
        G[79] !== v || G[80] !== b
          ? ((y = (0, a.jsxs)("div", { className: "flex flex-col gap-4", children: [v, b] })),
            (G[79] = v),
            (G[80] = b),
            (G[81] = y))
          : (y = G[81]),
        G[82] !== Y ||
        G[83] !== eK ||
        G[84] !== O ||
        G[85] !== eY ||
        G[86] !== eG ||
        G[87] !== eb ||
        G[88] !== ey ||
        G[89] !== eA ||
        G[90] !== R ||
        G[91] !== H ||
        G[92] !== K ||
        G[93] !== Z ||
        G[94] !== ex ||
        G[95] !== eH ||
        G[96] !== ew ||
        G[97] !== el ||
        G[98] !== ej ||
        G[99] !== eC ||
        G[100] !== ec ||
        G[101] !== q
          ? ((x =
              null != el || eH
                ? null
                : (0, a.jsx)(ek, {
                    sourceAudience: q ?? (ec ? "public" : void 0),
                    appCheck: Y,
                    canMigrate: O,
                    canPublishPlugin: eb,
                    canSharePlugin: ey,
                    failure: R,
                    fileCheck: H,
                    files: K,
                    hasCustomActions: Z,
                    isCheckingSharing: ex,
                    isWorkspaceAccount: ew,
                    sharingCheckFailed: ej,
                    sharingChecked: eC,
                    canEdit: eK,
                    canOmitUnavailableApps: eG,
                    canOmitOversizedFiles: eY,
                    editingDisabled: eA,
                  })),
            (G[82] = Y),
            (G[83] = eK),
            (G[84] = O),
            (G[85] = eY),
            (G[86] = eG),
            (G[87] = eb),
            (G[88] = ey),
            (G[89] = eA),
            (G[90] = R),
            (G[91] = H),
            (G[92] = K),
            (G[93] = Z),
            (G[94] = ex),
            (G[95] = eH),
            (G[96] = ew),
            (G[97] = el),
            (G[98] = ej),
            (G[99] = eC),
            (G[100] = ec),
            (G[101] = q),
            (G[102] = x))
          : (x = G[102]),
        G[103] !== eK ||
        G[104] !== eY ||
        G[105] !== H ||
        G[106] !== K ||
        G[107] !== eq ||
        G[108] !== eH ||
        G[109] !== el
          ? ((k =
              null == el &&
              eH &&
              null != H &&
              (eq || H.unavailable.length > 0 || H.unchecked.length > 0 || null != H.profilePicture)
                ? (0, a.jsx)("div", {
                    className: "w-full border-s border-default ps-3 text-sm text-default select-none",
                    children: (0, a.jsx)(en, { fileCheck: H, files: K, canOmitOversizedFiles: eY, canEdit: eK }),
                  })
                : null),
            (G[103] = eK),
            (G[104] = eY),
            (G[105] = H),
            (G[106] = K),
            (G[107] = eq),
            (G[108] = eH),
            (G[109] = el),
            (G[110] = k))
          : (k = G[110]),
        G[111] !== ee
          ? ((w = ee
              ? (0, a.jsx)("p", {
                  className: "sr-only",
                  role: "status",
                  children: (0, a.jsx)(h.A, {
                    id: "chatgptConversations.gpts.migration.pending",
                    defaultMessage: "Creating your plugin\u2026",
                  }),
                })
              : null),
            (G[111] = ee),
            (G[112] = w))
          : (w = G[112]),
        G[113] !== W || G[114] !== K || G[115] !== el
          ? ((P =
              null != W && W.length > 0
                ? (0, a.jsx)(B.Z, { failedFiles: W, files: K, migrationSucceeded: null != el })
                : null),
            (G[113] = W),
            (G[114] = K),
            (G[115] = el),
            (G[116] = P))
          : (P = G[116]),
        G[117] !== el || G[118] !== ez || G[119] !== L
          ? ((M =
              null != el && null != L && L.length > 0 ? (0, a.jsx)(eP.G, { count: L.length, filenames: ez }) : null),
            (G[117] = el),
            (G[118] = ez),
            (G[119] = L),
            (G[120] = M))
          : (M = G[120]),
        G[121] !== eT || G[122] !== eO || G[123] !== eD || G[124] !== eG || G[125] !== eZ || G[126] !== em
          ? ((z =
              eD &&
              (0, a.jsx)(n.m, {
                content: (0, a.jsxs)(a.Fragment, {
                  children: [
                    eG &&
                      eO &&
                      (0, a.jsx)(h.A, {
                        id: "chatgptConversations.gpts.migration.omitAppsAndFilesTooltip",
                        defaultMessage:
                          "Create the plugin without the unavailable apps and failed knowledge files. Invalid app settings and conversation starters may also be left out.",
                      }),
                    eG &&
                      !eO &&
                      (0, a.jsx)(h.A, {
                        id: "chatgptConversations.gpts.migration.omitUnavailableAppsTooltip",
                        defaultMessage:
                          "Create the plugin without the unavailable apps. Invalid app settings and conversation starters may also be left out.",
                      }),
                    !eG &&
                      (0, a.jsx)(h.A, {
                        id: "chatgptConversations.gpts.migration.omitFailedFilesTooltip",
                        defaultMessage:
                          "Create the plugin without the failed knowledge files. Invalid app settings and conversation starters may also be left out.",
                      }),
                  ],
                }),
                children: (0, a.jsx)(j.$, {
                  color: "ghostSecondary",
                  size: "dialogAction",
                  disabled: eZ || (!eT && !eG),
                  type: "button",
                  onClick: em,
                  children: (0, a.jsx)("span", {
                    className: "underline decoration-from-font underline-offset-2",
                    children: (0, a.jsx)(h.A, {
                      id: "chatgptConversations.gpts.migration.omitFailedFiles",
                      defaultMessage: "Migrate anyway",
                    }),
                  }),
                }),
              })),
            (G[121] = eT),
            (G[122] = eO),
            (G[123] = eD),
            (G[124] = eG),
            (G[125] = eZ),
            (G[126] = em),
            (G[127] = z))
          : (z = G[127]),
        G[128] !== eD || G[129] !== ee || G[130] !== eH || G[131] !== ep || G[132] !== el || G[133] !== eQ
          ? ((I =
              !eQ &&
              !eH &&
              !eD &&
              (0, a.jsx)(j.$, {
                color: "ghostSecondary",
                size: "dialogAction",
                disabled: ee,
                type: "button",
                onClick: ep,
                children: (0, a.jsxs)("span", {
                  className: "underline decoration-from-font underline-offset-2",
                  children: [
                    null != el &&
                      (0, a.jsx)(h.A, { id: "chatgptConversations.gpts.migration.done", defaultMessage: "Done" }),
                    null == el &&
                      (0, a.jsx)(h.A, {
                        id: "chatgptConversations.gpts.migration.later",
                        defaultMessage: "Migrate later",
                      }),
                  ],
                }),
              })),
            (G[128] = eD),
            (G[129] = ee),
            (G[130] = eH),
            (G[131] = ep),
            (G[132] = el),
            (G[133] = eQ),
            (G[134] = I))
          : (I = G[134]),
        G[135] !== p || G[136] !== z || G[137] !== I
          ? ((T = (0, a.jsxs)(A.Es, {
              className: "flex-col text-center",
              expandSingleButton: !1,
              children: [p, z, I],
            })),
            (G[135] = p),
            (G[136] = z),
            (G[137] = I),
            (G[138] = T))
          : (T = G[138]),
        G[139] !== y || G[140] !== x || G[141] !== k || G[142] !== w || G[143] !== P || G[144] !== M || G[145] !== T
          ? ((S = (0, a.jsxs)("div", {
              className: "flex flex-col gap-8 p-6 pt-14 text-start sm:p-10",
              children: [y, x, k, w, P, M, T],
            })),
            (G[139] = y),
            (G[140] = x),
            (G[141] = k),
            (G[142] = w),
            (G[143] = P),
            (G[144] = M),
            (G[145] = T),
            (G[146] = S))
          : (S = G[146]),
        G[147] !== m || G[148] !== S
          ? ((N = (0, a.jsx)(A.R4, { as: "form", size: "viewport", variant: "chatgpt", onSubmit: m, children: S })),
            (G[147] = m),
            (G[148] = S),
            (G[149] = N))
          : (N = G[149]),
        G[150] !== ee || G[151] !== ea || G[152] !== er || G[153] !== eJ || G[154] !== f || G[155] !== N
          ? ((F = (0, a.jsx)(C.lG, {
              open: !0,
              modal: ea,
              portalContainer: er,
              showDialogClose: eJ,
              shouldIgnoreClickOutside: ee,
              size: "beacon",
              closeButtonSize: "large",
              variant: "promotional",
              onOpenChange: f,
              children: N,
            })),
            (G[150] = ee),
            (G[151] = ea),
            (G[152] = er),
            (G[153] = eJ),
            (G[154] = f),
            (G[155] = N),
            (G[156] = F))
          : (F = G[156]),
        F
      )
    }
    function eE(e) {
      return "knowledge_file_too_large" === e.code && "knowledge_file" === e.resource.type
    }
    function eU(e) {
      let i = e?.status === "ready" ? e.apps : null,
        t = null == e || null != i,
        a = null != i && i.unavailable.length > 0
      return { appsChecked: t, hasUnavailableApps: a, appsAllowMigration: t && !a }
    }
  },
  z0fI(e, i, t) {
    var a = t("alUj"),
      s = t("niyd"),
      n = t("Uokk"),
      l = t("MM0V"),
      r = t("Wdu7"),
      o = t("hZax")
    function d(e) {
      return "knowledge_file" === e.type
    }
    function u(e) {
      return "profile_picture" === e.type
    }
    function c(e) {
      let i,
        t,
        l,
        r = (0, s.c)(12),
        { file: o, files: d, issues: u } = e
      if (r[0] !== o || r[1] !== d || r[2] !== u) {
        let e
        ;((i = u?.filter(
          (e) => "knowledge_file" === e.resource.type && null != o.file_id && e.resource.id === o.file_id,
        )),
          r[5] !== o || r[6] !== d
            ? ((e = d?.find((e) => e.file_id === o.file_id)), (r[5] = o), (r[6] = d), (r[7] = e))
            : (e = r[7]))
        let a = e
        ;((t =
          i?.find(f)?.resource.name || (a?.file_response_type === "full_file_response" ? a.name : void 0) || o.file_id),
          (r[0] = o),
          (r[1] = d),
          (r[2] = u),
          (r[3] = i),
          (r[4] = t))
      } else ((i = r[3]), (t = r[4]))
      let c = t
      return (
        r[8] !== o || r[9] !== i?.[0]?.message || r[10] !== c
          ? ((l = (0, a.jsx)("li", {
              className: "wrap-anywhere text-default select-text",
              children: c
                ? (0, a.jsx)(n.A, {
                    id: "chatgptConversations.gpts.migration.referenceFileCopyErrorWithFilename",
                    defaultMessage: "<strong>{filename}</strong> \u2014 {message}",
                    values: { filename: c, message: i?.[0]?.message || o.message, strong: p },
                  })
                : (0, a.jsx)(n.A, {
                    id: "chatgptConversations.gpts.migration.unnamedReferenceFileCopyErrorWithLabel",
                    defaultMessage: "<strong>Reference file</strong> \u2014 {message}",
                    values: { message: i?.[0]?.message || o.message, strong: g },
                  }),
            })),
            (r[8] = o),
            (r[9] = i?.[0]?.message),
            (r[10] = c),
            (r[11] = l))
          : (l = r[11]),
        l
      )
    }
    function g(e) {
      return (0, a.jsx)("strong", { children: e })
    }
    function p(e) {
      return (0, a.jsx)("strong", { children: e })
    }
    function f(e) {
      return e.resource.name
    }
    t.d(
      i,
      {},
      {
        Z: function (e) {
          let i,
            t,
            g,
            p,
            f,
            h,
            m = (0, s.c)(23),
            { failedFiles: v, files: _, issues: b, migrationSucceeded: y } = e,
            x = (0, o.Fj)("2513446768")
          m[0] !== x ? ((i = x.get("disable_gpt_updates", !1)), (m[0] = x), (m[1] = i)) : (i = m[1])
          let k = i
          m[2] !== v ? ((t = v.filter(u)), (m[2] = v), (m[3] = t)) : (t = m[3])
          let w = t
          if (m[4] !== v || m[5] !== _ || m[6] !== k || m[7] !== b || m[8] !== y || m[9] !== w.length) {
            let e,
              i = v.filter(d)
            if (y) {
              let i
              ;(m[13] === Symbol.for("react.memo_cache_sentinel")
                ? ((i = (0, a.jsx)(n.A, {
                    id: "chatgptConversations.gpts.migration.referenceCopyWarningAfterSuccess",
                    defaultMessage:
                      "Your plugin was created without these files. Open your plugin and choose Edit plugin to add them.",
                  })),
                  (m[13] = i))
                : (i = m[13]),
                (e = i))
            } else if (k) {
              let i
              ;(m[14] === Symbol.for("react.memo_cache_sentinel")
                ? ((i = (0, a.jsx)(n.A, {
                    id: "chatgptConversations.gpts.migration.referenceCopyFailedReadonlyDescription",
                    defaultMessage: "Your plugin wasn\u2019t created. Try again later.",
                  })),
                  (m[14] = i))
                : (i = m[14]),
                (e = i))
            } else {
              let i
              ;(m[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((i = (0, a.jsx)(n.A, {
                    id: "chatgptConversations.gpts.migration.referenceCopyFailedDescription",
                    defaultMessage:
                      "Your plugin wasn\u2019t created. Try again, or fix these files and republish the GPT.",
                  })),
                  (m[15] = i))
                : (i = m[15]),
                (e = i))
            }
            ;((g = "flex flex-col gap-3 text-start text-sm"),
              m[16] !== y || m[17] !== w.length
                ? ((p =
                    w.length > 0
                      ? (0, a.jsx)(l.l, {
                          type: "warning",
                          variant: "callout",
                          layout: "vertical",
                          role: "alert",
                          content: (0, a.jsx)("p", {
                            className: "select-none",
                            children: y
                              ? (0, a.jsx)(n.A, {
                                  id: "chatgptConversations.gpts.migration.profileCopyFailedAfterSuccess",
                                  defaultMessage:
                                    "Your plugin was created, but we couldn\u2019t copy the GPT\u2019s profile picture. To add a logo, open your plugin and choose Edit plugin.",
                                })
                              : (0, a.jsx)(n.A, {
                                  id: "chatgptConversations.gpts.migration.profileCopyFailedBeforeSuccess",
                                  defaultMessage:
                                    "We couldn\u2019t copy the GPT\u2019s profile picture. After migration succeeds, open your plugin and choose Edit plugin to add a logo.",
                                }),
                          }),
                        })
                      : null),
                  (m[16] = y),
                  (m[17] = w.length),
                  (m[18] = p))
                : (p = m[18]),
              (f =
                i.length > 0
                  ? (0, a.jsx)(r.F, {
                      level: "danger",
                      children: (0, a.jsxs)("div", {
                        className: "flex flex-col gap-1 text-sm",
                        children: [
                          (0, a.jsx)("h3", {
                            className: "font-semibold text-default select-none",
                            children: (0, a.jsx)(n.A, {
                              id: "chatgptConversations.gpts.migration.referenceCopyFailed",
                              defaultMessage:
                                "{count, plural, one {A reference file couldn\u2019t be synced} other {Reference files couldn\u2019t be synced}}",
                              values: { count: i.length },
                            }),
                          }),
                          (0, a.jsx)("p", { className: "text-secondary select-none", children: e }),
                          (0, a.jsx)("ul", {
                            className: "flex list-disc flex-col gap-1 ps-5",
                            children: i.map((e, i) => (0, a.jsx)(c, { file: e, files: _, issues: b }, i)),
                          }),
                        ],
                      }),
                    })
                  : null),
              (m[4] = v),
              (m[5] = _),
              (m[6] = k),
              (m[7] = b),
              (m[8] = y),
              (m[9] = w.length),
              (m[10] = g),
              (m[11] = p),
              (m[12] = f))
          } else ((g = m[10]), (p = m[11]), (f = m[12]))
          return (
            m[19] !== g || m[20] !== p || m[21] !== f
              ? ((h = (0, a.jsxs)("div", { className: g, children: [p, f] })),
                (m[19] = g),
                (m[20] = p),
                (m[21] = f),
                (m[22] = h))
              : (h = m[22]),
            h
          )
        },
      },
    )
  },
  w8VL(e, i, t) {
    let a = (0, t("H5Qk").YK)({
      description: {
        id: "chatgptConversations.gpts.migration.skippedFiles.description.unavailable",
        defaultMessage:
          "{count, plural, one {Your plugin was created without a knowledge file that is no longer available.} other {Your plugin was created without # knowledge files that are no longer available.}} You can add replacement files in Edit plugin.",
      },
    })
    t.d(i, {}, { o: a })
  },
  iJ7F(e, i, t) {
    var a = t("alUj"),
      s = t("niyd"),
      n = t("Uokk"),
      l = t("H5Qk"),
      r = t("MM0V"),
      o = t("w8VL")
    t.d(
      i,
      {},
      {
        G: function (e) {
          let i,
            t,
            d,
            u = (0, s.c)(7),
            { count: c, filenames: g } = e
          return (
            u[0] !== c
              ? ((i = (0, a.jsx)("p", { children: (0, a.jsx)(n.A, { ...o.o.description, values: { count: c } }) })),
                (u[0] = c),
                (u[1] = i))
              : (i = u[1]),
            u[2] !== g
              ? ((t =
                  null != g &&
                  g.length > 0 &&
                  (0, a.jsx)("p", {
                    children: (0, a.jsx)("strong", {
                      className: "font-medium select-text",
                      children: (0, a.jsx)(l.dT, { value: g, type: "conjunction" }),
                    }),
                  })),
                (u[2] = g),
                (u[3] = t))
              : (t = u[3]),
            u[4] !== i || u[5] !== t
              ? ((d = (0, a.jsx)(r.l, {
                  type: "warning",
                  variant: "callout",
                  layout: "vertical",
                  role: "alert",
                  content: (0, a.jsxs)("div", {
                    className: "flex flex-col gap-1 wrap-anywhere select-none",
                    children: [i, t],
                  }),
                })),
                (u[4] = i),
                (u[5] = t),
                (u[6] = d))
              : (d = u[6]),
            d
          )
        },
      },
    )
  },
}
//# sourceMappingURL=312708.4ec1071a1a.js.map
