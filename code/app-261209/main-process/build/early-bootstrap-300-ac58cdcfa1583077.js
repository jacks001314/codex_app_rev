"use strict"
;((exports.ids = [300]),
  (exports.modules = {
    13367(e, i, a) {
      var t = a(42524),
        n = a(86697),
        r = a(37418),
        l = a(24627),
        o = a(28230),
        d = a(59558)
      let s = (0, r.promisify)(l.gzip),
        c = (0, o.vB9)("content-tracing")
      async function u(e) {
        try {
          await (0, t.rm)(e, { force: !0 })
        } catch (i) {
          c().warning("Failed to remove temporary trace upload file.", { safe: {}, sensitive: { error: i, path: e } })
        }
      }
      a.d(
        i,
        {},
        {
          uploadTraceRecording: async function ({
            tracePath: e,
            additionalTraceFiles: i,
            buildFlavor: a,
            buildNumber: r,
            appVersion: l,
            traceRecordingNote: o,
            recordingDurationMs: c,
            correlation: g,
            runtimeHealth: p,
            rendererProfile: w,
            uploadFeedback: f,
          }) {
            let m = `${e}.gz`,
              y = i?.find((e) => e.endsWith(".pftrace")),
              v = y ?? m,
              h = `${e}.metadata.json`,
              _ = o?.trim() || null,
              b = null
            try {
              let o = null == y ? await (0, t.readFile)(e) : null,
                u =
                  o?.byteLength ??
                  (await (async function (e) {
                    let i = await (0, t.open)(e)
                    try {
                      let e = await i.stat()
                      return e.isFile() ? e.size : (await i.readFile()).byteLength
                    } finally {
                      await i.close()
                    }
                  })(e)),
                w = null == o ? null : await s(o)
              await Promise.all([
                ...(null == w ? [] : [(0, t.writeFile)(m, w)]),
                (0, t.writeFile)(
                  h,
                  JSON.stringify(
                    {
                      classification: "trace-recording",
                      description: _,
                      recordingDurationMs: c ?? null,
                      correlation: g ?? null,
                      runtimeHealth: p ?? null,
                      ...{},
                      trace: { filename: (0, n.basename)(y ?? e), sizeBytes: u, gzipSizeBytes: w?.byteLength ?? null },
                    },
                    null,
                    2,
                  ),
                ),
              ])
              let F = await (0, d.q$)()
              return (
                (b = F?.archiveId ?? null),
                (
                  await f({
                    classification: "trace-recording",
                    reason: _ ?? "Desktop content trace recording",
                    threadId: g?.conversationId ?? null,
                    includeLogs: !0,
                    extraLogFiles: [v, h, ...(i?.filter((e) => e !== y) ?? []), ...(F?.filePaths ?? [])],
                    tags: {
                      app_version: l,
                      app_build: r ?? void 0,
                      buildFlavor: a,
                      trace_recording: "content-trace",
                      trace_filename: (0, n.basename)(v),
                      platform: process.platform,
                      recording_duration_ms: null == c ? void 0 : String(c),
                      host_id: g?.hostId ?? void 0,
                      window_id: g?.windowId == null ? void 0 : String(g.windowId),
                      gpu_vendor: p?.gpuVendor ?? void 0,
                      gpu_renderer: p?.gpuRenderer ?? void 0,
                      hardware_acceleration:
                        null == p ? void 0 : p.hardwareAccelerationEnabled ? "enabled" : "disabled",
                    },
                  })
                ).threadId
              )
            } finally {
              await Promise.all([u(m), u(h), ...(null == b ? [] : [(0, d.NT)(b)])])
            }
          },
        },
      )
    },
  }))
//# sourceMappingURL=early-bootstrap-300-ac58cdcfa1583077.js.map
