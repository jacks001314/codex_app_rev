"use strict"
;((exports.ids = [545]),
  (exports.modules = {
    66568(e, t, i) {
      ;(i.d(t, { readLocalWorkspaceFile: () => p }), i(78335))
      var r = i(89477),
        a = i(86697),
        s = i.n(a),
        n = i(35418),
        o = i(40893)
      let l = o
          .YjP()
          .regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/)
          .refine((e) => "constructor" !== e && "prototype" !== e),
        c = o.aig().int().min(15).max(86400),
        u = o
          .Ikc({
            type: o.euz("tool"),
            tool: o.YjP().min(1).max(256),
            arguments: o.g1P(o.YjP(), o.Pq9()),
            refreshIntervalSeconds: c.min(900),
          })
          .strict()
      m(o.Ikc({ id: o.YjP().min(1).max(256), action: o.YjP().min(1).max(256) }).strict(), 256)
      let f = o.gMt("type", [
        o.Ikc({ type: o.euz("json"), value: o.Pq9() }).strict(),
        o
          .Ikc({
            type: o.euz("image"),
            url: o
              .OZ5()
              .max(8192)
              .refine((e) => {
                try {
                  let t = new URL(e)
                  return "https:" === t.protocol && !t.username && !t.password && !t.port && !/[#\\\s]/.test(e)
                } catch {
                  return !1
                }
              }),
          })
          .strict(),
        o
          .Ikc({
            type: o.euz("file"),
            path: o
              .YjP()
              .max(512)
              .regex(/^\.\/(?:[A-Za-z0-9_-][A-Za-z0-9._-]*\/)*[A-Za-z0-9_-][A-Za-z0-9._-]*$/),
          })
          .strict(),
        u,
        o
          .Ikc({
            type: o.euz("library"),
            libraryFileId: o.YjP().regex(/^libfile_[A-Za-z0-9_-]{1,128}$/),
            refreshIntervalSeconds: c,
          })
          .strict(),
      ])
      function m(e, t = 8) {
        return o.g1P(l, e).refine((e) => Object.keys(e).length <= t)
      }
      async function p(e, t, i, a) {
        if (!s().isAbsolute(e) || !s().isAbsolute(t) || null == (0, n.ShB)(s().dirname(t), e))
          throw Error("Workspace file is outside its trusted directory")
        let o = await (async function (e) {
          let [t, i] = await Promise.all([r.promises.realpath(e), r.promises.lstat(e, { bigint: !0 })])
          return { path: e, realPath: t, metadata: i }
        })(e)
        return (async function (e, t, i, a) {
          let o
          ;(a.throwIfAborted(), await h(e))
          let l = (0, n.ShB)(s().dirname(t), e.realPath)?.reverse()
          if (null == l) throw Error("Live visualization file is outside its directory")
          let c = await d(l)
          if (c.size !== l.length) throw Error("Live visualization file directory is unavailable")
          let u = await r.promises.lstat(t, { bigint: !0 })
          if (!u.isFile() || 1n !== u.nlink || u.size > BigInt(i)) throw Error("Live visualization file is unavailable")
          let f = await r.promises.open(
            t,
            r.constants.O_RDONLY | (r.constants.O_NOFOLLOW ?? 0) | (r.constants.O_NONBLOCK ?? 0),
          )
          try {
            let e = await f.stat({ bigint: !0 })
            if (!v(u, e)) throw Error("Live visualization file changed while opening")
            let s = Buffer.alloc(Number(u.size) + 1),
              n = 0
            for (; n < s.length;) {
              a.throwIfAborted()
              let { bytesRead: e } = await f.read(s, n, s.length - n, n)
              if (0 === e) break
              n += e
            }
            let [m, p, h] = await Promise.all([f.stat({ bigint: !0 }), r.promises.lstat(t, { bigint: !0 }), d(l)])
            if (n > i || !v(e, m) || !v(e, p) || h.size !== c.size || [...c].some(([e, t]) => h.get(e) !== t))
              throw Error("Live visualization file changed while reading")
            o = s.subarray(0, n)
          } finally {
            await f.close()
          }
          return (await h(e), o)
        })(o, s().resolve(o.realPath, s().relative(e, t)), i, a)
      }
      async function h(e) {
        let [t, i] = await Promise.all([r.promises.realpath(e.path), r.promises.lstat(e.path, { bigint: !0 })])
        if (!i.isDirectory() || i.dev !== e.metadata.dev || i.ino !== e.metadata.ino || t !== e.realPath)
          throw Error("Live visualization root is unavailable")
      }
      async function d(e) {
        let t = new Map()
        for (let i of e) {
          if (i !== e[0] && !t.has(s().dirname(i))) continue
          let a = await r.promises.lstat(i, { bigint: !0 }).catch(() => null)
          a?.isDirectory() && t.set(i, `${a.dev}:${a.ino}`)
        }
        return t
      }
      function v(e, t) {
        return (
          t.isFile() &&
          1n === t.nlink &&
          e.dev === t.dev &&
          e.ino === t.ino &&
          e.size === t.size &&
          e.mtimeNs === t.mtimeNs &&
          e.ctimeNs === t.ctimeNs
        )
      }
      ;(m(f),
        m(
          o
            .rej({
              type: o.euz("json"),
              value: o.IeY(function e(t, i = 0) {
                return "object" != typeof t
                  ? "string" == typeof t || "boolean" == typeof t || Number.isFinite(t)
                  : null == t ||
                      (!(i >= 16 || Object.hasOwn(t, "__proto__")) &&
                        (Array.isArray(t) ? t : Object.values(t)).every((t) => e(t, i + 1)))
              }),
            })
            .or(f)
            .or(u.partial({ refreshIntervalSeconds: !0 })),
          256,
        ),
        m(f.or(u.extend({ refreshIntervalSeconds: c.min(60) }))))
    },
  }))
//# sourceMappingURL=early-bootstrap-545-aeb8a3a8c9c99b4b.js.map
