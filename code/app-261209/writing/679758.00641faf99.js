export const __rspack_esm_ids = [679758]
export const __webpack_modules__ = {
  QGLS(e, t, o) {
    var r = o("meUz"),
      l = o("pDRe"),
      s = o("OiCI"),
      i = o("SPnB"),
      n = o("OFP1"),
      a = o("X6Vn"),
      d = o("SGsN"),
      c = o("Wbxh"),
      g = o("svjy"),
      p = o("ndjw")
    ;(o("G5p6"),
      o.d(
        t,
        {},
        {
          openWritingStyleDialog: async function (e, t, u) {
            let y = e.get(s.tT),
              w = e.get(i.PO).userId,
              f = () => !u?.aborted && e.get(s.tT) === y && e.get(i.PO).userId === w && "allowed" === e.get(n.lN).status
            if (null != y && null != w && f())
              try {
                let { AccountWritingStyleDialog: s } = await o.e(493889).then(() => o("Bvfk"))
                if (!f()) return
                if ((0, l.el)(t.hostId) || t.hostId === r.iwv)
                  return void (0, a.qf)(e, s, { ...t, project: null, workspaceRoots: [], accountId: y, userId: w })
                if (
                  void 0 === t.project &&
                  void 0 === e.get(p.bs) &&
                  (await e.query.getOrFetch(c.Mo, r.Q2Y.SELECTED_PROJECT), !f() || void 0 !== e.get(p.bs))
                )
                  return
                let i = void 0 === t.project ? e.get(p.Gt) : t.project
                if (null != i) {
                  let o = "remote" === i.type ? r.Q2Y.REMOTE_PROJECTS : r.Q2Y.LOCAL_PROJECTS
                  if ((null == e.query.getData(c.Mo, o) && (await e.query.getOrFetch(c.Mo, o)), !f())) return
                  let l = e.get(p.Gt)
                  if (void 0 === t.project && (l?.type !== i.type || l.projectId !== i.projectId)) return
                }
                let n = i?.type === "remote" ? e.get(p.U1, i.projectId)?.hostId : "local",
                  d = e.get(p.g, i)
                ;((n === t.hostId && (null == t.workspaceRoots || t.workspaceRoots.every((e) => d.includes(e)))) ||
                  (i = null),
                  (0, a.qf)(e, s, {
                    ...t,
                    project: i,
                    workspaceRoots: t.workspaceRoots ?? (null == i ? [] : d),
                    accountId: y,
                    userId: w,
                  }))
              } catch {
                if (!f()) return
                e.get(d.Id).danger(
                  e
                    .get(g.g)
                    .formatMessage({
                      id: "writingStyle.notReady",
                      defaultMessage: "Writing style isn't ready yet. Try again.",
                      description: "Recoverable error when the Writing style setup dialog could not be loaded",
                    }),
                  { errorAnalytics: { toastId: "writingStyle.notReady" } },
                )
              }
          },
        },
      ))
  },
}
//# sourceMappingURL=679758.00641faf99.js.map
