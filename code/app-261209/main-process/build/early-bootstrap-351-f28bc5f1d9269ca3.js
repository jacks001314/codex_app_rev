"use strict"
;((exports.ids = [351]),
  (exports.modules = {
    13098(t, e, a) {
      var i = a(42524),
        l = a(86697),
        n = a(55722),
        o = a(28230),
        s = a(59558)
      let c = (0, o.vB9)("dot-feedback-attachments")
      function r(t) {
        return 4 * Math.ceil(t / 3)
      }
      a.d(
        e,
        {},
        {
          collectDotFeedbackAttachments: async function (t) {
            let e = [],
              a = r(0xc800000)
            function o(t, i) {
              ;(e.push({ filename: t, content: i, mime_type: (0, n.lookup)(t) || "application/octet-stream" }),
                (a -= i.length))
            }
            for (let { name: e, contents: a } of t) o(e, a.toString("base64"))
            let u = null
            try {
              let t = 25 - e.length,
                n = await (0, s.rI)(new Date(), [], {
                  includeNativeHostDiagnostics: !0,
                  maxArchiveBytes: 0x4000000,
                  archiveBudget: { maxBytes: (a / 4) * 3 - 2 * t, maxParts: t },
                })
              for (let t of ((u = n.archiveId), n.filePaths)) {
                if (e.length >= 25) break
                let { size: n } = await (0, i.stat)(t)
                n > 0x4000000 || r(n) > a || o((0, l.basename)(t), await (0, i.readFile)(t, "base64"))
              }
            } catch (t) {
              c().warning("Could not attach desktop logs to Dot feedback", { safe: {}, sensitive: { error: t } })
            } finally {
              null != u && (await (0, s.NT)(u))
            }
            return e
          },
        },
      )
    },
  }))
//# sourceMappingURL=early-bootstrap-351-f28bc5f1d9269ca3.js.map
