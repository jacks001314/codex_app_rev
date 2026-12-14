"use strict"
;((exports.ids = [623]),
  (exports.modules = {
    29370(t, e, n) {
      var s = n(80208),
        o = n(60020),
        u = n(87499),
        r = n(65702),
        d = n(40893),
        c = n(23065)
      let i = d.Pq9().transform((t, e) => {
        try {
          return { customInstructions: (0, u.Rf)(r.Kh, t, { ignoreUnknownFields: !0 }).customInstructions ?? null }
        } catch {
          return (e.addIssue({ code: "custom", message: "Invalid Cloud agent settings response" }), c.tm)
        }
      })
      n.d(
        e,
        {},
        {
          cloudAgentSettingsEnvelope: function (t) {
            let e = r.zL.method[t.method],
              n = "updateCloudAgentSettings" === t.method ? { customInstructions: t.customInstructions } : {}
            return { method: `/${e.parent.typeName}/${e.name}`, request: (0, s.aB)(e.input, (0, o.v)(e.input, n)) }
          },
          cloudAgentSettingsResponse: i,
        },
      )
    },
  }))
//# sourceMappingURL=early-bootstrap-623-30bddf1caa236a2e.js.map
