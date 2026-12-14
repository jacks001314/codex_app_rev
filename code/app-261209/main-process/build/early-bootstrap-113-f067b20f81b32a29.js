"use strict"
;((exports.ids = [113]),
  (exports.modules = {
    87496(e, a, t) {
      var l = t(86697),
        i = t(4482),
        s = t(37119),
        n = t(93572)
      t.d(
        a,
        {},
        {
          showStartupRecoveryDialog: async function (e) {
            let a
            ;(await i.app.whenReady(), await (0, s.dh)((0, l.join)(i.app.getAppPath(), "..")))
            let t = (0, s.F$)(),
              o = [t.formatMessage(n.M.retry)]
            ;(null == e && o.push(t.formatMessage(n.M.signOut)), o.push(t.formatMessage(n.M.quit)))
            let r = o.length - 1
            if (null == e) a = t.formatMessage(n.M.detail)
            else if (null == e.filePath)
              a = t.formatMessage({
                ...n.M.configDetailWithoutLocation,
                values: { detail: e.detail, paragraphBreak: "\n\n" },
              })
            else {
              let l = [e.filePath, e.line, e.column].filter((e) => null != e).join(":"),
                i = `${l}: `
              a = t.formatMessage({
                ...n.M.configDetailWithLocation,
                values: {
                  location: l,
                  detail: e.detail.startsWith(i) ? e.detail.slice(i.length) : e.detail,
                  paragraphBreak: "\n\n",
                  lineBreak: "\n",
                },
              })
            }
            let { response: g } = await i.dialog.showMessageBox({
              type: "warning",
              message: null == e ? t.formatMessage(n.M.title) : t.formatMessage(n.M.configTitle),
              detail: a,
              buttons: o,
              defaultId: 0,
              cancelId: r,
              noLink: !0,
            })
            return g === r ? "quit" : null == e && 1 === g ? "sign-out" : "retry"
          },
        },
      )
    },
  }))
//# sourceMappingURL=early-bootstrap-113-f067b20f81b32a29.js.map
