export const __rspack_esm_ids = [996150]
export const __webpack_modules__ = {
  f8lQ(e) {
    var t = {
      single_source_shortest_paths: function (e, r, l) {
        var c,
          o,
          i,
          n,
          a,
          s,
          u,
          d = {},
          f = {}
        f[r] = 0
        var p = t.PriorityQueue.make()
        for (p.push(r, 0); !p.empty();)
          for (i in ((o = (c = p.pop()).value), (n = c.cost), (a = e[o] || {})))
            a.hasOwnProperty(i) &&
              ((s = n + a[i]), (u = f[i]), (void 0 === f[i] || u > s) && ((f[i] = s), p.push(i, s), (d[i] = o)))
        if (void 0 !== l && void 0 === f[l]) throw Error(["Could not find a path from ", r, " to ", l, "."].join(""))
        return d
      },
      extract_shortest_path_from_predecessor_list: function (e, t) {
        for (var r = [], l = t; l;) (r.push(l), e[l], (l = e[l]))
        return (r.reverse(), r)
      },
      find_path: function (e, r, l) {
        var c = t.single_source_shortest_paths(e, r, l)
        return t.extract_shortest_path_from_predecessor_list(c, l)
      },
      PriorityQueue: {
        make: function (e) {
          var r,
            l = t.PriorityQueue,
            c = {}
          for (r in ((e = e || {}), l)) l.hasOwnProperty(r) && (c[r] = l[r])
          return ((c.queue = []), (c.sorter = e.sorter || l.default_sorter), c)
        },
        default_sorter: function (e, t) {
          return e.cost - t.cost
        },
        push: function (e, t) {
          ;(this.queue.push({ value: e, cost: t }), this.queue.sort(this.sorter))
        },
        pop: function () {
          return this.queue.shift()
        },
        empty: function () {
          return 0 === this.queue.length
        },
      },
    }
    e.exports = t
  },
  rFhZ(e, t, r) {
    let l = r("VJml"),
      c = r("GN25"),
      o = r("g2wZ"),
      i = r("du2n")
    function n(e, t, r, o, i) {
      let n = [].slice.call(arguments, 1),
        a = n.length,
        s = "function" == typeof n[a - 1]
      if (!s && !l()) throw Error("Callback required as last argument")
      if (s) {
        if (a < 2) throw Error("Too few arguments provided")
        2 === a
          ? ((i = r), (r = t), (t = o = void 0))
          : 3 === a &&
            (t.getContext && void 0 === i ? ((i = o), (o = void 0)) : ((i = o), (o = r), (r = t), (t = void 0)))
      } else {
        if (a < 1) throw Error("Too few arguments provided")
        return (
          1 === a ? ((r = t), (t = o = void 0)) : 2 !== a || t.getContext || ((o = r), (r = t), (t = void 0)),
          new Promise(function (l, i) {
            try {
              let i = c.create(r, o)
              l(e(i, t, o))
            } catch (e) {
              i(e)
            }
          })
        )
      }
      try {
        let l = c.create(r, o)
        i(null, e(l, t, o))
      } catch (e) {
        i(e)
      }
    }
    ;((t.vt = c.create),
      n.bind(null, o.render),
      n.bind(null, o.renderToDataURL),
      n.bind(null, function (e, t, r) {
        return i.render(e, r)
      }))
  },
  VJml(e) {
    e.exports = function () {
      return "function" == typeof Promise && Promise.prototype && Promise.prototype.then
    }
  },
  NxDs(e, t, r) {
    let l = r("YBfX").getSymbolSize
    ;((t.getRowColCoords = function (e) {
      if (1 === e) return []
      let t = Math.floor(e / 7) + 2,
        r = l(e),
        c = 145 === r ? 26 : 2 * Math.ceil((r - 13) / (2 * t - 2)),
        o = [r - 7]
      for (let e = 1; e < t - 1; e++) o[e] = o[e - 1] - c
      return (o.push(6), o.reverse())
    }),
      (t.getPositions = function (e) {
        let r = [],
          l = t.getRowColCoords(e),
          c = l.length
        for (let e = 0; e < c; e++)
          for (let t = 0; t < c; t++)
            (0 !== e || 0 !== t) && (0 !== e || t !== c - 1) && (e !== c - 1 || 0 !== t) && r.push([l[e], l[t]])
        return r
      }))
  },
  XrtS(e, t, r) {
    let l = r("VFGm"),
      c = [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
        " ",
        "$",
        "%",
        "*",
        "+",
        "-",
        ".",
        "/",
        ":",
      ]
    function o(e) {
      ;((this.mode = l.ALPHANUMERIC), (this.data = e))
    }
    ;((o.getBitsLength = function (e) {
      return 11 * Math.floor(e / 2) + (e % 2) * 6
    }),
      (o.prototype.getLength = function () {
        return this.data.length
      }),
      (o.prototype.getBitsLength = function () {
        return o.getBitsLength(this.data.length)
      }),
      (o.prototype.write = function (e) {
        let t
        for (t = 0; t + 2 <= this.data.length; t += 2) {
          let r = 45 * c.indexOf(this.data[t])
          ;((r += c.indexOf(this.data[t + 1])), e.put(r, 11))
        }
        this.data.length % 2 && e.put(c.indexOf(this.data[t]), 6)
      }),
      (e.exports = o))
  },
  PrMp(e) {
    function t() {
      ;((this.buffer = []), (this.length = 0))
    }
    ;((t.prototype = {
      get: function (e) {
        let t = Math.floor(e / 8)
        return ((this.buffer[t] >>> (7 - (e % 8))) & 1) == 1
      },
      put: function (e, t) {
        for (let r = 0; r < t; r++) this.putBit(((e >>> (t - r - 1)) & 1) == 1)
      },
      getLengthInBits: function () {
        return this.length
      },
      putBit: function (e) {
        let t = Math.floor(this.length / 8)
        ;(this.buffer.length <= t && this.buffer.push(0),
          e && (this.buffer[t] |= 128 >>> (this.length % 8)),
          this.length++)
      },
    }),
      (e.exports = t))
  },
  QOw5(e) {
    function t(e) {
      if (!e || e < 1) throw Error("BitMatrix size must be defined and greater than 0")
      ;((this.size = e), (this.data = new Uint8Array(e * e)), (this.reservedBit = new Uint8Array(e * e)))
    }
    ;((t.prototype.set = function (e, t, r, l) {
      let c = e * this.size + t
      ;((this.data[c] = r), l && (this.reservedBit[c] = !0))
    }),
      (t.prototype.get = function (e, t) {
        return this.data[e * this.size + t]
      }),
      (t.prototype.xor = function (e, t, r) {
        this.data[e * this.size + t] ^= r
      }),
      (t.prototype.isReserved = function (e, t) {
        return this.reservedBit[e * this.size + t]
      }),
      (e.exports = t))
  },
  dees(e, t, r) {
    let l = r("VFGm")
    function c(e) {
      ;((this.mode = l.BYTE),
        "string" == typeof e ? (this.data = new TextEncoder().encode(e)) : (this.data = new Uint8Array(e)))
    }
    ;((c.getBitsLength = function (e) {
      return 8 * e
    }),
      (c.prototype.getLength = function () {
        return this.data.length
      }),
      (c.prototype.getBitsLength = function () {
        return c.getBitsLength(this.data.length)
      }),
      (c.prototype.write = function (e) {
        for (let t = 0, r = this.data.length; t < r; t++) e.put(this.data[t], 8)
      }),
      (e.exports = c))
  },
  lbSx(e, t, r) {
    let l = r("Uv0t"),
      c = [
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4,
        5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6, 11, 16, 19, 6,
        13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21,
        29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33,
        45, 54, 18, 35, 48, 57, 19, 37, 51, 60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47,
        65, 77, 25, 49, 68, 81,
      ],
      o = [
        7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72, 88, 36, 64, 96, 112, 40, 72, 108,
        130, 48, 88, 132, 156, 60, 110, 160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308, 104, 198,
        288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308, 448, 532, 180, 338, 504, 588,
        196, 364, 546, 650, 224, 416, 600, 700, 224, 442, 644, 750, 252, 476, 690, 816, 270, 504, 750, 900, 300, 560,
        810, 960, 312, 588, 870, 1050, 336, 644, 952, 1110, 360, 700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140,
        1350, 450, 812, 1200, 1440, 480, 868, 1290, 1530, 510, 924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530,
        1800, 570, 1064, 1590, 1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860, 2220, 720, 1316,
        1950, 2310, 750, 1372, 2040, 2430,
      ]
    ;((t.getBlocksCount = function (e, t) {
      switch (t) {
        case l.L:
          return c[(e - 1) * 4 + 0]
        case l.M:
          return c[(e - 1) * 4 + 1]
        case l.Q:
          return c[(e - 1) * 4 + 2]
        case l.H:
          return c[(e - 1) * 4 + 3]
        default:
          return
      }
    }),
      (t.getTotalCodewordsCount = function (e, t) {
        switch (t) {
          case l.L:
            return o[(e - 1) * 4 + 0]
          case l.M:
            return o[(e - 1) * 4 + 1]
          case l.Q:
            return o[(e - 1) * 4 + 2]
          case l.H:
            return o[(e - 1) * 4 + 3]
          default:
            return
        }
      }))
  },
  Uv0t(e, t) {
    ;((t.L = { bit: 1 }),
      (t.M = { bit: 0 }),
      (t.Q = { bit: 3 }),
      (t.H = { bit: 2 }),
      (t.isValid = function (e) {
        return e && void 0 !== e.bit && e.bit >= 0 && e.bit < 4
      }),
      (t.from = function (e, r) {
        if (t.isValid(e)) return e
        try {
          if ("string" != typeof e) throw Error("Param is not a string")
          switch (e.toLowerCase()) {
            case "l":
            case "low":
              return t.L
            case "m":
            case "medium":
              return t.M
            case "q":
            case "quartile":
              return t.Q
            case "h":
            case "high":
              return t.H
            default:
              throw Error("Unknown EC Level: " + e)
          }
        } catch (e) {
          return r
        }
      }))
  },
  IibT(e, t, r) {
    let l = r("YBfX").getSymbolSize
    t.getPositions = function (e) {
      let t = l(e)
      return [
        [0, 0],
        [t - 7, 0],
        [0, t - 7],
      ]
    }
  },
  gdIu(e, t, r) {
    let l = r("YBfX"),
      c = l.getBCHDigit(1335)
    t.getEncodedBits = function (e, t) {
      let r = (e.bit << 3) | t,
        o = r << 10
      for (; l.getBCHDigit(o) - c >= 0;) o ^= 1335 << (l.getBCHDigit(o) - c)
      return ((r << 10) | o) ^ 21522
    }
  },
  aaID(e, t) {
    let r = new Uint8Array(512),
      l = new Uint8Array(256),
      c = 1
    for (let e = 0; e < 255; e++) ((r[e] = c), (l[c] = e), 256 & (c <<= 1) && (c ^= 285))
    for (let e = 255; e < 512; e++) r[e] = r[e - 255]
    ;((t.exp = function (e) {
      return r[e]
    }),
      (t.mul = function (e, t) {
        return 0 === e || 0 === t ? 0 : r[l[e] + l[t]]
      }))
  },
  MEGq(e, t, r) {
    let l = r("VFGm"),
      c = r("YBfX")
    function o(e) {
      ;((this.mode = l.KANJI), (this.data = e))
    }
    ;((o.getBitsLength = function (e) {
      return 13 * e
    }),
      (o.prototype.getLength = function () {
        return this.data.length
      }),
      (o.prototype.getBitsLength = function () {
        return o.getBitsLength(this.data.length)
      }),
      (o.prototype.write = function (e) {
        let t
        for (t = 0; t < this.data.length; t++) {
          let r = c.toSJIS(this.data[t])
          if (r >= 33088 && r <= 40956) r -= 33088
          else if (r >= 57408 && r <= 60351) r -= 49472
          else throw Error("Invalid SJIS character: " + this.data[t] + "\nMake sure your charset is UTF-8")
          ;((r = ((r >>> 8) & 255) * 192 + (255 & r)), e.put(r, 13))
        }
      }),
      (e.exports = o))
  },
  LE59(e, t) {
    t.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7,
    }
    ;((t.isValid = function (e) {
      return null != e && "" !== e && !isNaN(e) && e >= 0 && e <= 7
    }),
      (t.from = function (e) {
        return t.isValid(e) ? parseInt(e, 10) : void 0
      }),
      (t.getPenaltyN1 = function (e) {
        let t = e.size,
          r = 0,
          l = 0,
          c = 0,
          o = null,
          i = null
        for (let n = 0; n < t; n++) {
          ;((l = c = 0), (o = i = null))
          for (let a = 0; a < t; a++) {
            let t = e.get(n, a)
            ;(t === o ? l++ : (l >= 5 && (r += 3 + (l - 5)), (o = t), (l = 1)),
              (t = e.get(a, n)) === i ? c++ : (c >= 5 && (r += 3 + (c - 5)), (i = t), (c = 1)))
          }
          ;(l >= 5 && (r += 3 + (l - 5)), c >= 5 && (r += 3 + (c - 5)))
        }
        return r
      }),
      (t.getPenaltyN2 = function (e) {
        let t = e.size,
          r = 0
        for (let l = 0; l < t - 1; l++)
          for (let c = 0; c < t - 1; c++) {
            let t = e.get(l, c) + e.get(l, c + 1) + e.get(l + 1, c) + e.get(l + 1, c + 1)
            ;(4 === t || 0 === t) && r++
          }
        return 3 * r
      }),
      (t.getPenaltyN3 = function (e) {
        let t = e.size,
          r = 0,
          l = 0,
          c = 0
        for (let o = 0; o < t; o++) {
          l = c = 0
          for (let i = 0; i < t; i++)
            ((l = ((l << 1) & 2047) | e.get(o, i)),
              i >= 10 && (1488 === l || 93 === l) && r++,
              (c = ((c << 1) & 2047) | e.get(i, o)),
              i >= 10 && (1488 === c || 93 === c) && r++)
        }
        return 40 * r
      }),
      (t.getPenaltyN4 = function (e) {
        let t = 0,
          r = e.data.length
        for (let l = 0; l < r; l++) t += e.data[l]
        return 10 * Math.abs(Math.ceil((100 * t) / r / 5) - 10)
      }),
      (t.applyMask = function (e, r) {
        let l = r.size
        for (let c = 0; c < l; c++)
          for (let o = 0; o < l; o++)
            r.isReserved(o, c) ||
              r.xor(
                o,
                c,
                (function (e, r, l) {
                  switch (e) {
                    case t.Patterns.PATTERN000:
                      return (r + l) % 2 == 0
                    case t.Patterns.PATTERN001:
                      return r % 2 == 0
                    case t.Patterns.PATTERN010:
                      return l % 3 == 0
                    case t.Patterns.PATTERN011:
                      return (r + l) % 3 == 0
                    case t.Patterns.PATTERN100:
                      return (Math.floor(r / 2) + Math.floor(l / 3)) % 2 == 0
                    case t.Patterns.PATTERN101:
                      return ((r * l) % 2) + ((r * l) % 3) == 0
                    case t.Patterns.PATTERN110:
                      return (((r * l) % 2) + ((r * l) % 3)) % 2 == 0
                    case t.Patterns.PATTERN111:
                      return (((r * l) % 3) + ((r + l) % 2)) % 2 == 0
                    default:
                      throw Error("bad maskPattern:" + e)
                  }
                })(e, o, c),
              )
      }),
      (t.getBestMask = function (e, r) {
        let l = Object.keys(t.Patterns).length,
          c = 0,
          o = 1 / 0
        for (let i = 0; i < l; i++) {
          ;(r(i), t.applyMask(i, e))
          let l = t.getPenaltyN1(e) + t.getPenaltyN2(e) + t.getPenaltyN3(e) + t.getPenaltyN4(e)
          ;(t.applyMask(i, e), l < o && ((o = l), (c = i)))
        }
        return c
      }))
  },
  VFGm(e, t, r) {
    let l = r("Y8xa"),
      c = r("fFdr")
    ;((t.NUMERIC = { id: "Numeric", bit: 1, ccBits: [10, 12, 14] }),
      (t.ALPHANUMERIC = { id: "Alphanumeric", bit: 2, ccBits: [9, 11, 13] }),
      (t.BYTE = { id: "Byte", bit: 4, ccBits: [8, 16, 16] }),
      (t.KANJI = { id: "Kanji", bit: 8, ccBits: [8, 10, 12] }),
      (t.MIXED = { bit: -1 }),
      (t.getCharCountIndicator = function (e, t) {
        if (!e.ccBits) throw Error("Invalid mode: " + e)
        if (!l.isValid(t)) throw Error("Invalid version: " + t)
        return t >= 1 && t < 10 ? e.ccBits[0] : t < 27 ? e.ccBits[1] : e.ccBits[2]
      }),
      (t.getBestModeForData = function (e) {
        return c.testNumeric(e) ? t.NUMERIC : c.testAlphanumeric(e) ? t.ALPHANUMERIC : c.testKanji(e) ? t.KANJI : t.BYTE
      }),
      (t.toString = function (e) {
        if (e && e.id) return e.id
        throw Error("Invalid mode")
      }),
      (t.isValid = function (e) {
        return e && e.bit && e.ccBits
      }),
      (t.from = function (e, r) {
        if (t.isValid(e)) return e
        try {
          if ("string" != typeof e) throw Error("Param is not a string")
          switch (e.toLowerCase()) {
            case "numeric":
              return t.NUMERIC
            case "alphanumeric":
              return t.ALPHANUMERIC
            case "kanji":
              return t.KANJI
            case "byte":
              return t.BYTE
            default:
              throw Error("Unknown mode: " + e)
          }
        } catch (e) {
          return r
        }
      }))
  },
  meD9(e, t, r) {
    let l = r("VFGm")
    function c(e) {
      ;((this.mode = l.NUMERIC), (this.data = e.toString()))
    }
    ;((c.getBitsLength = function (e) {
      return 10 * Math.floor(e / 3) + (e % 3 ? (e % 3) * 3 + 1 : 0)
    }),
      (c.prototype.getLength = function () {
        return this.data.length
      }),
      (c.prototype.getBitsLength = function () {
        return c.getBitsLength(this.data.length)
      }),
      (c.prototype.write = function (e) {
        let t, r
        for (t = 0; t + 3 <= this.data.length; t += 3) ((r = parseInt(this.data.substr(t, 3), 10)), e.put(r, 10))
        let l = this.data.length - t
        l > 0 && ((r = parseInt(this.data.substr(t), 10)), e.put(r, 3 * l + 1))
      }),
      (e.exports = c))
  },
  CyKQ(e, t, r) {
    let l = r("aaID")
    ;((t.mul = function (e, t) {
      let r = new Uint8Array(e.length + t.length - 1)
      for (let c = 0; c < e.length; c++) for (let o = 0; o < t.length; o++) r[c + o] ^= l.mul(e[c], t[o])
      return r
    }),
      (t.mod = function (e, t) {
        let r = new Uint8Array(e)
        for (; r.length - t.length >= 0;) {
          let e = r[0]
          for (let c = 0; c < t.length; c++) r[c] ^= l.mul(t[c], e)
          let c = 0
          for (; c < r.length && 0 === r[c];) c++
          r = r.slice(c)
        }
        return r
      }),
      (t.generateECPolynomial = function (e) {
        let r = new Uint8Array([1])
        for (let c = 0; c < e; c++) r = t.mul(r, new Uint8Array([1, l.exp(c)]))
        return r
      }))
  },
  GN25(e, t, r) {
    let l = r("YBfX"),
      c = r("Uv0t"),
      o = r("PrMp"),
      i = r("QOw5"),
      n = r("NxDs"),
      a = r("IibT"),
      s = r("LE59"),
      u = r("lbSx"),
      d = r("F0J9"),
      f = r("SIJL"),
      p = r("gdIu"),
      h = r("VFGm"),
      g = r("qjFV")
    function y(e, t, r) {
      let l,
        c,
        o = e.size,
        i = p.getEncodedBits(t, r)
      for (l = 0; l < 15; l++)
        ((c = ((i >> l) & 1) == 1),
          l < 6 ? e.set(l, 8, c, !0) : l < 8 ? e.set(l + 1, 8, c, !0) : e.set(o - 15 + l, 8, c, !0),
          l < 8 ? e.set(8, o - l - 1, c, !0) : l < 9 ? e.set(8, 15 - l - 1 + 1, c, !0) : e.set(8, 15 - l - 1, c, !0))
      e.set(o - 8, 8, 1, !0)
    }
    t.create = function (e, t) {
      let r, p
      if (void 0 === e || "" === e) throw Error("No input text")
      let x = c.M
      return (
        void 0 !== t &&
          ((x = c.from(t.errorCorrectionLevel, c.M)),
          (r = f.from(t.version)),
          (p = s.from(t.maskPattern)),
          t.toSJISFunc && l.setToSJISFunction(t.toSJISFunc)),
        (function (e, t, r, c) {
          let p
          if (Array.isArray(e)) p = g.fromArray(e)
          else if ("string" == typeof e) {
            let l = t
            if (!l) {
              let t = g.rawSplit(e)
              l = f.getBestVersionForData(t, r)
            }
            p = g.fromString(e, l || 40)
          } else throw Error("Invalid data")
          let x = f.getBestVersionForData(p, r)
          if (!x) throw Error("The amount of data is too big to be stored in a QR Code")
          if (t) {
            if (t < x)
              throw Error(
                "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " +
                  x +
                  ".\n",
              )
          } else t = x
          let m = (function (e, t, r) {
              let c = new o()
              r.forEach(function (t) {
                ;(c.put(t.mode.bit, 4), c.put(t.getLength(), h.getCharCountIndicator(t.mode, e)), t.write(c))
              })
              let i = (l.getSymbolTotalCodewords(e) - u.getTotalCodewordsCount(e, t)) * 8
              for (c.getLengthInBits() + 4 <= i && c.put(0, 4); c.getLengthInBits() % 8 != 0;) c.putBit(0)
              let n = (i - c.getLengthInBits()) / 8
              for (let e = 0; e < n; e++) c.put(e % 2 ? 17 : 236, 8)
              return (function (e, t, r) {
                let c,
                  o,
                  i = l.getSymbolTotalCodewords(t),
                  n = i - u.getTotalCodewordsCount(t, r),
                  a = u.getBlocksCount(t, r),
                  s = i % a,
                  f = a - s,
                  p = Math.floor(i / a),
                  h = Math.floor(n / a),
                  g = h + 1,
                  y = p - h,
                  x = new d(y),
                  m = 0,
                  C = Array(a),
                  b = Array(a),
                  w = 0,
                  v = new Uint8Array(e.buffer)
                for (let e = 0; e < a; e++) {
                  let t = e < f ? h : g
                  ;((C[e] = v.slice(m, m + t)), (b[e] = x.encode(C[e])), (m += t), (w = Math.max(w, t)))
                }
                let A = new Uint8Array(i),
                  M = 0
                for (c = 0; c < w; c++) for (o = 0; o < a; o++) c < C[o].length && (A[M++] = C[o][c])
                for (c = 0; c < y; c++) for (o = 0; o < a; o++) A[M++] = b[o][c]
                return A
              })(c, e, t)
            })(t, r, p),
            C = new i(l.getSymbolSize(t))
          !(function (e, t) {
            let r = e.size,
              l = a.getPositions(t)
            for (let t = 0; t < l.length; t++) {
              let c = l[t][0],
                o = l[t][1]
              for (let t = -1; t <= 7; t++)
                if (!(c + t <= -1) && !(r <= c + t))
                  for (let l = -1; l <= 7; l++)
                    o + l <= -1 ||
                      r <= o + l ||
                      ((t >= 0 && t <= 6 && (0 === l || 6 === l)) ||
                      (l >= 0 && l <= 6 && (0 === t || 6 === t)) ||
                      (t >= 2 && t <= 4 && l >= 2 && l <= 4)
                        ? e.set(c + t, o + l, !0, !0)
                        : e.set(c + t, o + l, !1, !0))
            }
          })(C, t)
          let b = C.size
          for (let e = 8; e < b - 8; e++) {
            let t = e % 2 == 0
            ;(C.set(e, 6, t, !0), C.set(6, e, t, !0))
          }
          return (
            !(function (e, t) {
              let r = n.getPositions(t)
              for (let t = 0; t < r.length; t++) {
                let l = r[t][0],
                  c = r[t][1]
                for (let t = -2; t <= 2; t++)
                  for (let r = -2; r <= 2; r++)
                    -2 === t || 2 === t || -2 === r || 2 === r || (0 === t && 0 === r)
                      ? e.set(l + t, c + r, !0, !0)
                      : e.set(l + t, c + r, !1, !0)
              }
            })(C, t),
            y(C, r, 0),
            t >= 7 &&
              (function (e, t) {
                let r,
                  l,
                  c,
                  o = e.size,
                  i = f.getEncodedBits(t)
                for (let t = 0; t < 18; t++)
                  ((r = Math.floor(t / 3)),
                    (l = (t % 3) + o - 8 - 3),
                    (c = ((i >> t) & 1) == 1),
                    e.set(r, l, c, !0),
                    e.set(l, r, c, !0))
              })(C, t),
            !(function (e, t) {
              let r = e.size,
                l = -1,
                c = r - 1,
                o = 7,
                i = 0
              for (let n = r - 1; n > 0; n -= 2)
                for (6 === n && n--; ;) {
                  for (let r = 0; r < 2; r++)
                    if (!e.isReserved(c, n - r)) {
                      let l = !1
                      ;(i < t.length && (l = ((t[i] >>> o) & 1) == 1), e.set(c, n - r, l), -1 == --o && (i++, (o = 7)))
                    }
                  if ((c += l) < 0 || r <= c) {
                    ;((c -= l), (l = -l))
                    break
                  }
                }
            })(C, m),
            isNaN(c) && (c = s.getBestMask(C, y.bind(null, C, r))),
            s.applyMask(c, C),
            y(C, r, c),
            { modules: C, version: t, errorCorrectionLevel: r, maskPattern: c, segments: p }
          )
        })(e, r, x, p)
      )
    }
  },
  F0J9(e, t, r) {
    let l = r("CyKQ")
    function c(e) {
      ;((this.genPoly = void 0), (this.degree = e), this.degree && this.initialize(this.degree))
    }
    ;((c.prototype.initialize = function (e) {
      ;((this.degree = e), (this.genPoly = l.generateECPolynomial(this.degree)))
    }),
      (c.prototype.encode = function (e) {
        if (!this.genPoly) throw Error("Encoder not initialized")
        let t = new Uint8Array(e.length + this.degree)
        t.set(e)
        let r = l.mod(t, this.genPoly),
          c = this.degree - r.length
        if (c > 0) {
          let e = new Uint8Array(this.degree)
          return (e.set(r, c), e)
        }
        return r
      }),
      (e.exports = c))
  },
  fFdr(e, t) {
    let r = "[0-9]+",
      l =
        "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+",
      c = "(?:(?![A-Z0-9 $%*+\\-./:]|" + (l = l.replace(/u/g, "\\u")) + ")(?:.|[\r\n]))+"
    ;((t.KANJI = RegExp(l, "g")),
      (t.BYTE_KANJI = RegExp("[^A-Z0-9 $%*+\\-./:]+", "g")),
      (t.BYTE = RegExp(c, "g")),
      (t.NUMERIC = RegExp(r, "g")),
      (t.ALPHANUMERIC = RegExp("[A-Z $%*+\\-./:]+", "g")))
    let o = RegExp("^" + l + "$"),
      i = RegExp("^" + r + "$"),
      n = RegExp("^[A-Z0-9 $%*+\\-./:]+$")
    ;((t.testKanji = function (e) {
      return o.test(e)
    }),
      (t.testNumeric = function (e) {
        return i.test(e)
      }),
      (t.testAlphanumeric = function (e) {
        return n.test(e)
      }))
  },
  qjFV(e, t, r) {
    let l = r("VFGm"),
      c = r("meD9"),
      o = r("XrtS"),
      i = r("dees"),
      n = r("MEGq"),
      a = r("fFdr"),
      s = r("YBfX"),
      u = r("f8lQ")
    function d(e) {
      return unescape(encodeURIComponent(e)).length
    }
    function f(e, t, r) {
      let l,
        c = []
      for (; null !== (l = e.exec(r));) c.push({ data: l[0], index: l.index, mode: t, length: l[0].length })
      return c
    }
    function p(e) {
      let t,
        r,
        c = f(a.NUMERIC, l.NUMERIC, e),
        o = f(a.ALPHANUMERIC, l.ALPHANUMERIC, e)
      return (
        s.isKanjiModeEnabled()
          ? ((t = f(a.BYTE, l.BYTE, e)), (r = f(a.KANJI, l.KANJI, e)))
          : ((t = f(a.BYTE_KANJI, l.BYTE, e)), (r = [])),
        c
          .concat(o, t, r)
          .sort(function (e, t) {
            return e.index - t.index
          })
          .map(function (e) {
            return { data: e.data, mode: e.mode, length: e.length }
          })
      )
    }
    function h(e, t) {
      switch (t) {
        case l.NUMERIC:
          return c.getBitsLength(e)
        case l.ALPHANUMERIC:
          return o.getBitsLength(e)
        case l.KANJI:
          return n.getBitsLength(e)
        case l.BYTE:
          return i.getBitsLength(e)
      }
    }
    function g(e, t) {
      let r,
        a = l.getBestModeForData(e)
      if ((r = l.from(t, a)) !== l.BYTE && r.bit < a.bit)
        throw Error(
          '"' + e + '" cannot be encoded with mode ' + l.toString(r) + ".\n Suggested mode is: " + l.toString(a),
        )
      switch ((r === l.KANJI && !s.isKanjiModeEnabled() && (r = l.BYTE), r)) {
        case l.NUMERIC:
          return new c(e)
        case l.ALPHANUMERIC:
          return new o(e)
        case l.KANJI:
          return new n(e)
        case l.BYTE:
          return new i(e)
      }
    }
    ;((t.fromArray = function (e) {
      return e.reduce(function (e, t) {
        return ("string" == typeof t ? e.push(g(t, null)) : t.data && e.push(g(t.data, t.mode)), e)
      }, [])
    }),
      (t.fromString = function (e, r) {
        let c = (function (e, t) {
            let r = {},
              c = { start: {} },
              o = ["start"]
            for (let i = 0; i < e.length; i++) {
              let n = e[i],
                a = []
              for (let e = 0; e < n.length; e++) {
                let s = n[e],
                  u = "" + i + e
                ;(a.push(u), (r[u] = { node: s, lastCount: 0 }), (c[u] = {}))
                for (let e = 0; e < o.length; e++) {
                  let i = o[e]
                  r[i] && r[i].node.mode === s.mode
                    ? ((c[i][u] = h(r[i].lastCount + s.length, s.mode) - h(r[i].lastCount, s.mode)),
                      (r[i].lastCount += s.length))
                    : (r[i] && (r[i].lastCount = s.length),
                      (c[i][u] = h(s.length, s.mode) + 4 + l.getCharCountIndicator(s.mode, t)))
                }
              }
              o = a
            }
            for (let e = 0; e < o.length; e++) c[o[e]].end = 0
            return { map: c, table: r }
          })(
            (function (e) {
              let t = []
              for (let r = 0; r < e.length; r++) {
                let c = e[r]
                switch (c.mode) {
                  case l.NUMERIC:
                    t.push([
                      c,
                      { data: c.data, mode: l.ALPHANUMERIC, length: c.length },
                      { data: c.data, mode: l.BYTE, length: c.length },
                    ])
                    break
                  case l.ALPHANUMERIC:
                    t.push([c, { data: c.data, mode: l.BYTE, length: c.length }])
                    break
                  case l.KANJI:
                    t.push([c, { data: c.data, mode: l.BYTE, length: d(c.data) }])
                    break
                  case l.BYTE:
                    t.push([{ data: c.data, mode: l.BYTE, length: d(c.data) }])
                }
              }
              return t
            })(p(e, s.isKanjiModeEnabled())),
            r,
          ),
          o = u.find_path(c.map, "start", "end"),
          i = []
        for (let e = 1; e < o.length - 1; e++) i.push(c.table[o[e]].node)
        return t.fromArray(
          i.reduce(function (e, t) {
            let r = e.length - 1 >= 0 ? e[e.length - 1] : null
            return (r && r.mode === t.mode ? (e[e.length - 1].data += t.data) : e.push(t), e)
          }, []),
        )
      }),
      (t.rawSplit = function (e) {
        return t.fromArray(p(e, s.isKanjiModeEnabled()))
      }))
  },
  YBfX(e, t) {
    let r,
      l = [
        0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258,
        1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706,
      ]
    ;((t.getSymbolSize = function (e) {
      if (!e) throw Error('"version" cannot be null or undefined')
      if (e < 1 || e > 40) throw Error('"version" should be in range from 1 to 40')
      return 4 * e + 17
    }),
      (t.getSymbolTotalCodewords = function (e) {
        return l[e]
      }),
      (t.getBCHDigit = function (e) {
        let t = 0
        for (; 0 !== e;) (t++, (e >>>= 1))
        return t
      }),
      (t.setToSJISFunction = function (e) {
        if ("function" != typeof e) throw Error('"toSJISFunc" is not a valid function.')
        r = e
      }),
      (t.isKanjiModeEnabled = function () {
        return void 0 !== r
      }),
      (t.toSJIS = function (e) {
        return r(e)
      }))
  },
  Y8xa(e, t) {
    t.isValid = function (e) {
      return !isNaN(e) && e >= 1 && e <= 40
    }
  },
  SIJL(e, t, r) {
    let l = r("YBfX"),
      c = r("lbSx"),
      o = r("Uv0t"),
      i = r("VFGm"),
      n = r("Y8xa"),
      a = l.getBCHDigit(7973)
    function s(e, t) {
      return i.getCharCountIndicator(e, t) + 4
    }
    ;((t.from = function (e, t) {
      return n.isValid(e) ? parseInt(e, 10) : t
    }),
      (t.getCapacity = function (e, t, r) {
        if (!n.isValid(e)) throw Error("Invalid QR Code version")
        void 0 === r && (r = i.BYTE)
        let o = (l.getSymbolTotalCodewords(e) - c.getTotalCodewordsCount(e, t)) * 8
        if (r === i.MIXED) return o
        let a = o - s(r, e)
        switch (r) {
          case i.NUMERIC:
            return Math.floor((a / 10) * 3)
          case i.ALPHANUMERIC:
            return Math.floor((a / 11) * 2)
          case i.KANJI:
            return Math.floor(a / 13)
          case i.BYTE:
          default:
            return Math.floor(a / 8)
        }
      }),
      (t.getBestVersionForData = function (e, r) {
        let l,
          c = o.from(r, o.M)
        if (Array.isArray(e)) {
          if (e.length > 1) {
            for (let r = 1; r <= 40; r++)
              if (
                (function (e, t) {
                  let r = 0
                  return (
                    e.forEach(function (e) {
                      let l = s(e.mode, t)
                      r += l + e.getBitsLength()
                    }),
                    r
                  )
                })(e, r) <= t.getCapacity(r, c, i.MIXED)
              )
                return r
            return
          }
          if (0 === e.length) return 1
          l = e[0]
        } else l = e
        return (function (e, r, l) {
          for (let c = 1; c <= 40; c++) if (r <= t.getCapacity(c, l, e)) return c
        })(l.mode, l.getLength(), c)
      }),
      (t.getEncodedBits = function (e) {
        if (!n.isValid(e) || e < 7) throw Error("Invalid QR Code version")
        let t = e << 12
        for (; l.getBCHDigit(t) - a >= 0;) t ^= 7973 << (l.getBCHDigit(t) - a)
        return (e << 12) | t
      }))
  },
  g2wZ(e, t, r) {
    let l = r("hidh")
    ;((t.render = function (e, t, r) {
      var c
      let o = r,
        i = t
      ;(void 0 !== o || (t && t.getContext) || ((o = t), (t = void 0)),
        t ||
          (i = (function () {
            try {
              return document.createElement("canvas")
            } catch (e) {
              throw Error("You need to specify a canvas element")
            }
          })()),
        (o = l.getOptions(o)))
      let n = l.getImageWidth(e.modules.size, o),
        a = i.getContext("2d"),
        s = a.createImageData(n, n)
      return (
        l.qrToImageData(s.data, e, o),
        (c = i),
        a.clearRect(0, 0, c.width, c.height),
        c.style || (c.style = {}),
        (c.height = n),
        (c.width = n),
        (c.style.height = n + "px"),
        (c.style.width = n + "px"),
        a.putImageData(s, 0, 0),
        i
      )
    }),
      (t.renderToDataURL = function (e, r, l) {
        let c = l
        ;(void 0 !== c || (r && r.getContext) || ((c = r), (r = void 0)), c || (c = {}))
        let o = t.render(e, r, c),
          i = c.type || "image/png",
          n = c.rendererOpts || {}
        return o.toDataURL(i, n.quality)
      }))
  },
  du2n(e, t, r) {
    let l = r("hidh")
    function c(e, t) {
      let r = e.a / 255,
        l = t + '="' + e.hex + '"'
      return r < 1 ? l + " " + t + '-opacity="' + r.toFixed(2).slice(1) + '"' : l
    }
    function o(e, t, r) {
      let l = e + t
      return (void 0 !== r && (l += " " + r), l)
    }
    t.render = function (e, t, r) {
      let i = l.getOptions(t),
        n = e.modules.size,
        a = e.modules.data,
        s = n + 2 * i.margin,
        u = i.color.light.a ? "<path " + c(i.color.light, "fill") + ' d="M0 0h' + s + "v" + s + 'H0z"/>' : "",
        d =
          "<path " +
          c(i.color.dark, "stroke") +
          ' d="' +
          (function (e, t, r) {
            let l = "",
              c = 0,
              i = !1,
              n = 0
            for (let a = 0; a < e.length; a++) {
              let s = Math.floor(a % t),
                u = Math.floor(a / t)
              ;(s || i || (i = !0),
                e[a]
                  ? (n++,
                    (a > 0 && s > 0 && e[a - 1]) ||
                      ((l += i ? o("M", s + r, 0.5 + u + r) : o("m", c, 0)), (c = 0), (i = !1)),
                    (s + 1 < t && e[a + 1]) || ((l += o("h", n)), (n = 0)))
                  : c++)
            }
            return l
          })(a, n, i.margin) +
          '"/>',
        f =
          '<svg xmlns="http://www.w3.org/2000/svg" ' +
          (i.width ? 'width="' + i.width + '" height="' + i.width + '" ' : "") +
          ('viewBox="0 0 ' + s + " ") +
          s +
          '" shape-rendering="crispEdges">' +
          u +
          d +
          "</svg>\n"
      return ("function" == typeof r && r(null, f), f)
    }
  },
  hidh(e, t) {
    function r(e) {
      if (("number" == typeof e && (e = e.toString()), "string" != typeof e))
        throw Error("Color should be defined as hex string")
      let t = e.slice().replace("#", "").split("")
      if (t.length < 3 || 5 === t.length || t.length > 8) throw Error("Invalid hex color: " + e)
      ;((3 === t.length || 4 === t.length) &&
        (t = Array.prototype.concat.apply(
          [],
          t.map(function (e) {
            return [e, e]
          }),
        )),
        6 === t.length && t.push("F", "F"))
      let r = parseInt(t.join(""), 16)
      return {
        r: (r >> 24) & 255,
        g: (r >> 16) & 255,
        b: (r >> 8) & 255,
        a: 255 & r,
        hex: "#" + t.slice(0, 6).join(""),
      }
    }
    ;((t.getOptions = function (e) {
      ;(e || (e = {}), e.color || (e.color = {}))
      let t = void 0 === e.margin || null === e.margin || e.margin < 0 ? 4 : e.margin,
        l = e.width && e.width >= 21 ? e.width : void 0,
        c = e.scale || 4
      return {
        width: l,
        scale: l ? 4 : c,
        margin: t,
        color: { dark: r(e.color.dark || "#000000ff"), light: r(e.color.light || "#ffffffff") },
        type: e.type,
        rendererOpts: e.rendererOpts || {},
      }
    }),
      (t.getScale = function (e, t) {
        return t.width && t.width >= e + 2 * t.margin ? t.width / (e + 2 * t.margin) : t.scale
      }),
      (t.getImageWidth = function (e, r) {
        let l = t.getScale(e, r)
        return Math.floor((e + 2 * r.margin) * l)
      }),
      (t.qrToImageData = function (e, r, l) {
        let c = r.modules.size,
          o = r.modules.data,
          i = t.getScale(c, l),
          n = Math.floor((c + 2 * l.margin) * i),
          a = l.margin * i,
          s = [l.color.light, l.color.dark]
        for (let t = 0; t < n; t++)
          for (let r = 0; r < n; r++) {
            let u = (t * n + r) * 4,
              d = l.color.light
            ;(t >= a &&
              r >= a &&
              t < n - a &&
              r < n - a &&
              (d = s[+!!o[Math.floor((t - a) / i) * c + Math.floor((r - a) / i)]]),
              (e[u++] = d.r),
              (e[u++] = d.g),
              (e[u++] = d.b),
              (e[u] = d.a))
          }
      }))
  },
  UHU9(e, t, r) {
    e.exports = r.p + "assets/521c28fb8484.svg"
  },
  RomW(e, t, r) {
    e.exports = r.p + "assets/2c511bca4ae8.svg"
  },
  WENx(e, t, r) {
    e.exports = r.p + "assets/4cf3d0a677b2.svg"
  },
  xkns(e, t, r) {
    var l = r("alUj")
    ;(r("AApV"),
      (t.A = (e) =>
        (0, l.jsxs)("svg", {
          width: 20,
          height: 21,
          viewBox: "0 0 20 21",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, l.jsx)("path", {
              d: "M12.1599 7.63617C12.3713 7.33596 12.7863 7.26372 13.0866 7.47504C13.3867 7.68642 13.4589 8.10153 13.2477 8.40179L9.28876 14.0268C9.17264 14.1917 8.98808 14.2954 8.7868 14.308C8.61044 14.319 8.43764 14.2592 8.30634 14.144L8.25262 14.0912L6.16962 11.7993L6.08954 11.6918C5.93136 11.4259 5.97666 11.0761 6.21454 10.8598C6.45225 10.6439 6.80379 10.6326 7.05341 10.8149L7.15399 10.9047L8.67841 12.5815L12.1599 7.63617Z",
              fill: "currentColor",
            }),
            (0, l.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M9.99506 2.81226C14.3664 2.81226 17.9101 6.35596 17.9101 10.7273C17.9101 15.0986 14.3664 18.6423 9.99506 18.6423C5.62372 18.6423 2.08002 15.0986 2.08002 10.7273C2.08002 6.35596 5.62372 2.81226 9.99506 2.81226ZM9.99506 4.14233C6.35826 4.14233 3.4101 7.0905 3.4101 10.7273C3.4101 14.3641 6.35826 17.3123 9.99506 17.3123C13.6319 17.3123 16.58 14.3641 16.58 10.7273C16.58 7.0905 13.6319 4.14233 9.99506 4.14233Z",
              fill: "currentColor",
            }),
          ],
        })))
  },
  WZRF(e, t, r) {
    var l = r("alUj")
    ;(r("AApV"),
      (t.A = (e) =>
        (0, l.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, l.jsx)("path", {
            d: "M3.50205 16.6664V13.3333C3.50205 12.9661 3.79982 12.6683 4.16709 12.6683H7.5001L7.63389 12.682C7.93696 12.7439 8.16514 13.0119 8.16514 13.3333C8.16514 13.6547 7.93696 13.9227 7.63389 13.9847L7.5001 13.9984H5.47471C6.58687 15.2249 8.21848 16.0013 10.0001 16.0013C13.06 16.0013 15.586 13.711 15.9552 10.7513L15.9854 10.6195C16.0846 10.3266 16.3786 10.1335 16.6974 10.1732C17.0617 10.2186 17.3198 10.551 17.2745 10.9154L17.2247 11.2523C16.6301 14.7051 13.6225 17.3313 10.0001 17.3314C8.01108 17.3314 6.17193 16.5383 4.83213 15.2474V16.6664C4.83213 17.0335 4.53416 17.3312 4.16709 17.3314C3.79982 17.3314 3.50205 17.0336 3.50205 16.6664ZM4.04502 9.24936C3.99941 9.61354 3.66706 9.87179 3.30283 9.82651C2.93839 9.78106 2.67926 9.44877 2.72471 9.08432L4.04502 9.24936ZM10.0001 2.6683C11.994 2.66834 13.8372 3.46552 15.1778 4.76205V3.33334C15.1778 2.96617 15.4757 2.66846 15.8429 2.6683C16.2101 2.6683 16.5079 2.96607 16.5079 3.33334V6.66635C16.5079 7.03362 16.2101 7.33139 15.8429 7.33139H12.5099C12.1426 7.33139 11.8448 7.03362 11.8448 6.66635C11.845 6.29923 12.1427 6.00131 12.5099 6.00131H14.5255C13.4134 4.77489 11.7816 3.99842 10.0001 3.99838C6.94004 3.99838 4.41411 6.28948 4.04502 9.24936L3.38486 9.16635L2.72471 9.08432C3.1758 5.46703 6.26081 2.6683 10.0001 2.6683Z",
            fill: "currentColor",
          }),
        })))
  },
  DEpn(e, t, r) {
    var l = r("alUj"),
      c = r("niyd"),
      o = r("ephf"),
      i = r("OaxY"),
      n = r("GIZ9"),
      a = r("on57"),
      s = r("Uokk"),
      u = r("ygO2"),
      d = r("HOLv"),
      f = r("wwME"),
      p = r("wp6O"),
      h = r("AtE1"),
      g = r("CVHj")
    function y(e) {
      let t,
        r,
        u,
        f,
        p,
        h = (0, c.c)(7),
        { variant: g } = e,
        y =
          "dialog" === g
            ? "w-[380px] gap-4"
            : "w-full max-w-[400px] divide-y-[0.5px] divide-border overflow-hidden rounded-2xl border border-default"
      return (
        h[0] !== y ? ((t = (0, a.A)("flex flex-col", y)), (h[0] = y), (h[1] = t)) : (t = h[1]),
        h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)(x, {
              icon: (0, l.jsx)(d.I, { asset: n.Y }),
              title: (0, l.jsx)(s.A, {
                id: "codexMobile.setupDialog.initial.feature.threads.title",
                defaultMessage: "Pick up where you left off",
              }),
              children: (0, l.jsx)(s.A, {
                id: "codexMobile.setupDialog.initial.feature.threads.description",
                defaultMessage: "Continue any chat or project from the ChatGPT desktop app",
              }),
            })),
            (h[2] = r))
          : (r = h[2]),
        h[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, l.jsx)(x, {
              icon: (0, l.jsx)(d.I, { asset: o.O }),
              title: (0, l.jsx)(s.A, {
                id: "codexMobile.setupDialog.initial.feature.notifications.title",
                defaultMessage: "Stay in the loop",
              }),
              children: (0, l.jsx)(s.A, {
                id: "codexMobile.setupDialog.initial.feature.notifications.description",
                defaultMessage: "Get notified when ChatGPT finishes a task or needs your attention",
              }),
            })),
            (h[3] = u))
          : (u = h[3]),
        h[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, l.jsx)(x, {
              icon: (0, l.jsx)(d.I, { asset: i.h }),
              title: (0, l.jsx)(s.A, {
                id: "codexMobile.setupDialog.initial.feature.actions.title",
                defaultMessage: "Start something new",
              }),
              children: (0, l.jsx)(s.A, {
                id: "codexMobile.setupDialog.initial.feature.actions.description",
                defaultMessage: "Just send a message to start a chat on your desktop",
              }),
            })),
            (h[4] = f))
          : (f = h[4]),
        h[5] !== t
          ? ((p = (0, l.jsxs)("div", { className: t, children: [r, u, f] })), (h[5] = t), (h[6] = p))
          : (p = h[6]),
        p
      )
    }
    function x(e) {
      let t,
        r,
        o,
        i,
        n,
        a = (0, c.c)(12),
        { children: s, icon: u, title: d } = e
      return (
        a[0] !== u
          ? ((t = (0, l.jsx)("div", {
              className: "flex h-8 w-8 shrink-0 items-center justify-center text-default",
              children: u,
            })),
            (a[0] = u),
            (a[1] = t))
          : (t = a[1]),
        a[2] !== d
          ? ((r = (0, l.jsx)("div", {
              className: "text-base leading-normal tracking-normal text-default",
              children: d,
            })),
            (a[2] = d),
            (a[3] = r))
          : (r = a[3]),
        a[4] !== s
          ? ((o = (0, l.jsx)("div", {
              className: "text-sm leading-normal tracking-normal text-codex-description",
              children: s,
            })),
            (a[4] = s),
            (a[5] = o))
          : (o = a[5]),
        a[6] !== r || a[7] !== o
          ? ((i = (0, l.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col gap-1 text-start", children: [r, o] })),
            (a[6] = r),
            (a[7] = o),
            (a[8] = i))
          : (i = a[8]),
        a[9] !== t || a[10] !== i
          ? ((n = (0, l.jsxs)("div", { className: "flex items-center gap-4 px-[14px] py-2", children: [t, i] })),
            (a[9] = t),
            (a[10] = i),
            (a[11] = n))
          : (n = a[11]),
        n
      )
    }
    r.d(
      t,
      {},
      {
        D9: function (e) {
          let t,
            r,
            o,
            i,
            n,
            a = (0, c.c)(8),
            { onContinueOnChatGPT: d, variant: f } = e
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(s.A, {
                  id: "codexMobile.setupDialog.mfaRequired.heading",
                  defaultMessage: "Turn on Multi-Factor Authentication",
                })),
                (r = (0, l.jsx)(s.A, {
                  id: "codexMobile.setupDialog.mfaRequired.description",
                  defaultMessage:
                    "To enable this feature, you\u2019ll need to turn on Multi-Factor Authentication for your ChatGPT account",
                })),
                (a[0] = t),
                (a[1] = r))
              : ((t = a[0]), (r = a[1])),
            a[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((o = (0, l.jsx)(s.A, {
                  id: "codexMobile.setupDialog.mfaRequired.primary",
                  defaultMessage: "Continue on chatgpt.com",
                })),
                (a[2] = o))
              : (o = a[2]),
            a[3] !== d
              ? ((i = (0, l.jsx)(u.$, { size: "large", className: "justify-center", onClick: d, children: o })),
                (a[3] = d),
                (a[4] = i))
              : (i = a[4]),
            a[5] !== i || a[6] !== f
              ? ((n = (0, l.jsx)(p._, { variant: f, heading: t, description: r, children: i })),
                (a[5] = i),
                (a[6] = f),
                (a[7] = n))
              : (n = a[7]),
            n
          )
        },
        QB: function (e) {
          var t, r
          let o,
            i,
            n,
            d,
            h,
            g,
            x,
            m,
            C,
            b,
            w,
            v,
            A = (0, c.c)(34),
            { onSkip: M, onStartSetup: k, showStartSetupError: j, setupInProgress: S, variant: E } = e,
            { platform: N } = (0, f.V)()
          A[0] !== N || A[1] !== E
            ? ((t = E),
              (r = N),
              (o =
                "dialog" === t
                  ? "macOS" !== r
                    ? (0, l.jsx)(s.A, {
                        id: "codexMobile.setupDialog.initial.heading.windows",
                        defaultMessage: "Connect a device to this PC",
                      })
                    : (0, l.jsx)(s.A, {
                        id: "codexMobile.setupDialog.initial.heading.desktop",
                        defaultMessage: "Connect a device to this Mac",
                      })
                  : "macOS" !== r
                    ? (0, l.jsx)(s.A, {
                        id: "codexMobile.setupPage.initial.heading.windows",
                        defaultMessage: "Connect your phone to this PC",
                      })
                    : (0, l.jsx)(s.A, {
                        id: "codexMobile.setupDialog.initial.heading",
                        defaultMessage: "Connect your phone to this Mac",
                      })),
              (A[0] = N),
              (A[1] = E),
              (A[2] = o))
            : (o = A[2])
          let I = o
          ;(A[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, l.jsx)(s.A, {
                id: "codexMobile.setupDialog.initial.description",
                defaultMessage: "Continue chats from the ChatGPT desktop app on your phone or another device",
              })),
              (A[3] = i))
            : (i = A[3]),
            A[4] !== E ? ((n = (0, l.jsx)(y, { variant: E })), (A[4] = E), (A[5] = n)) : (n = A[5]))
          let P = "page" === E && "w-full max-w-[400px]"
          ;(A[6] !== P
            ? ((d = (0, a.A)("flex flex-wrap items-center justify-center gap-3", P)), (A[6] = P), (A[7] = d))
            : (d = A[7]),
            A[8] !== M || A[9] !== S || A[10] !== E
              ? ((h =
                  "dialog" === E
                    ? (0, l.jsx)(u.$, {
                        color: "secondary",
                        onClick: M,
                        size: "large",
                        className: "justify-center",
                        disabled: S,
                        children: (0, l.jsx)(s.A, {
                          id: "codexMobile.setupDialog.initial.skip",
                          defaultMessage: "Later",
                        }),
                      })
                    : null),
                (A[8] = M),
                (A[9] = S),
                (A[10] = E),
                (A[11] = h))
              : (h = A[11]))
          let U = "page" === E && "w-full"
          return (
            A[12] !== U ? ((g = (0, a.A)("justify-center", U)), (A[12] = U), (A[13] = g)) : (g = A[13]),
            A[14] === Symbol.for("react.memo_cache_sentinel")
              ? ((x = (0, l.jsx)(s.A, {
                  id: "codexMobile.setupDialog.initial.primary",
                  defaultMessage: "Get started",
                })),
                (A[14] = x))
              : (x = A[14]),
            A[15] !== k || A[16] !== S || A[17] !== g
              ? ((m = (0, l.jsx)(u.$, { onClick: k, size: "large", className: g, loading: S, children: x })),
                (A[15] = k),
                (A[16] = S),
                (A[17] = g),
                (A[18] = m))
              : (m = A[18]),
            A[19] !== m || A[20] !== d || A[21] !== h
              ? ((C = (0, l.jsxs)("div", { className: d, children: [h, m] })),
                (A[19] = m),
                (A[20] = d),
                (A[21] = h),
                (A[22] = C))
              : (C = A[22]),
            A[23] !== E
              ? ((b =
                  "page" === E
                    ? (0, l.jsx)("div", {
                        className: "w-full max-w-[400px] text-center text-xs leading-normal text-codex-description",
                        children: (0, l.jsx)(s.A, {
                          id: "codexMobile.setupPage.initial.securityNotice",
                          defaultMessage:
                            "ChatGPT can access your desktop\u2014including files, apps, and your browser\u2014to complete tasks you send from your phone. This can introduce security risks. Only connect devices that you own and trust.",
                        }),
                      })
                    : null),
                (A[23] = E),
                (A[24] = b))
              : (b = A[24]),
            A[25] !== j
              ? ((w = j
                  ? (0, l.jsx)("div", {
                      className: "text-sm text-danger",
                      children: (0, l.jsx)(s.A, {
                        id: "codexMobile.setupDialog.initial.startSetupError",
                        defaultMessage: "Couldn\u2019t check security requirements. Try again",
                      }),
                    })
                  : null),
                (A[25] = j),
                (A[26] = w))
              : (w = A[26]),
            A[27] !== I || A[28] !== C || A[29] !== b || A[30] !== w || A[31] !== n || A[32] !== E
              ? ((v = (0, l.jsxs)(p._, { variant: E, heading: I, description: i, children: [n, C, b, w] })),
                (A[27] = I),
                (A[28] = C),
                (A[29] = b),
                (A[30] = w),
                (A[31] = n),
                (A[32] = E),
                (A[33] = v))
              : (v = A[33]),
            v
          )
        },
        Ri: function (e) {
          let t,
            r,
            o,
            i,
            n,
            a,
            d = (0, c.c)(12),
            { onAllowHost: f, setupInProgress: h, showAllowHostError: g, variant: y } = e
          return (
            d[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(s.A, {
                  id: "codexMobile.setupDialog.allowHost.heading",
                  defaultMessage: "Allow devices to control this computer?",
                })),
                (r = (0, l.jsx)(s.A, {
                  id: "codexMobile.setupDialog.allowHost.description",
                  defaultMessage:
                    "This lets authorized devices, such as your phone, connect to ChatGPT and control this computer remotely",
                })),
                (d[0] = t),
                (d[1] = r))
              : ((t = d[0]), (r = d[1])),
            d[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((o = (0, l.jsx)(s.A, { id: "codexMobile.setupDialog.allowHost.primary", defaultMessage: "Allow" })),
                (d[2] = o))
              : (o = d[2]),
            d[3] !== f || d[4] !== h
              ? ((i = (0, l.jsx)(u.$, {
                  size: "large",
                  className: "justify-center",
                  loading: h,
                  onClick: f,
                  children: o,
                })),
                (d[3] = f),
                (d[4] = h),
                (d[5] = i))
              : (i = d[5]),
            d[6] !== g
              ? ((n = g
                  ? (0, l.jsx)("div", {
                      className: "text-sm text-danger",
                      children: (0, l.jsx)(s.A, {
                        id: "codexMobile.setupDialog.allowHost.error",
                        defaultMessage: "Couldn\u2019t enable remote control. Try again",
                      }),
                    })
                  : null),
                (d[6] = g),
                (d[7] = n))
              : (n = d[7]),
            d[8] !== i || d[9] !== n || d[10] !== y
              ? ((a = (0, l.jsxs)(p._, { variant: y, heading: t, description: r, children: [i, n] })),
                (d[8] = i),
                (d[9] = n),
                (d[10] = y),
                (d[11] = a))
              : (a = d[11]),
            a
          )
        },
        fn: function (e) {
          let t,
            r,
            o,
            i,
            n = (0, c.c)(5),
            { onManageConnections: a } = e
          return (
            n[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)(s.A, { id: "codexMobile.setupPage.ready.remoteHeading", defaultMessage: "Remote" })),
                (r = (0, l.jsx)(s.A, {
                  id: "codexMobile.setupPage.ready.description",
                  defaultMessage: "Scan QR code to set up a new phone or manage existing connections",
                })),
                (n[0] = t),
                (n[1] = r))
              : ((t = n[0]), (r = n[1])),
            n[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((o = (0, l.jsx)(g.K, { showDeviceTypeSelector: !1 })), (n[2] = o))
              : (o = n[2]),
            n[3] !== a
              ? ((i = (0, l.jsx)(p._, {
                  variant: "page",
                  heading: t,
                  description: r,
                  children: (0, l.jsxs)("div", {
                    className: "flex w-full max-w-[460px] flex-col items-center gap-6",
                    children: [o, (0, l.jsx)(h.D5, { onManageConnections: a })],
                  }),
                })),
                (n[3] = a),
                (n[4] = i))
              : (i = n[4]),
            i
          )
        },
        hD: y,
      },
    )
  },
  wp6O(e, t, r) {
    var l = r("alUj"),
      c = r("niyd"),
      o = r("on57")
    r.d(
      t,
      {},
      {
        _: function (e) {
          let t,
            r,
            i,
            n,
            a,
            s,
            u = (0, c.c)(21),
            { children: d, description: f, headerAdornment: p, heading: h, variant: g } = e,
            y = "page" === g && "max-w-[400px]"
          u[0] !== y
            ? ((t = (0, o.A)("flex w-full flex-col gap-2 text-center", y)), (u[0] = y), (u[1] = t))
            : (t = u[1])
          let x = "dialog" === g ? "heading-dialog text-pretty" : "text-xl leading-tight font-normal text-pretty"
          ;(u[2] !== h || u[3] !== x
            ? ((r = (0, l.jsx)("div", { className: x, children: h })), (u[2] = h), (u[3] = x), (u[4] = r))
            : (r = u[4]),
            u[5] !== f || u[6] !== g
              ? ((i =
                  null != f
                    ? (0, l.jsx)("div", {
                        className: (0, o.A)(
                          "dialog" === g ? "text-base" : "text-lg",
                          "leading-normal tracking-normal text-pretty text-codex-description",
                        ),
                        children: f,
                      })
                    : null),
                (u[5] = f),
                (u[6] = g),
                (u[7] = i))
              : (i = u[7]),
            u[8] !== t || u[9] !== r || u[10] !== i
              ? ((n = (0, l.jsxs)("div", { className: t, children: [r, i] })),
                (u[8] = t),
                (u[9] = r),
                (u[10] = i),
                (u[11] = n))
              : (n = u[11]),
            u[12] !== p || u[13] !== n
              ? ((a = (0, l.jsxs)(l.Fragment, { children: [p, n] })), (u[12] = p), (u[13] = n), (u[14] = a))
              : (a = u[14]))
          let m = a
          if ("dialog" === g) {
            let e
            return (
              u[15] !== d || u[16] !== m
                ? ((e = (0, l.jsxs)("div", {
                    className: "flex w-full flex-col items-center gap-6 px-6 py-6 select-none",
                    children: [m, d],
                  })),
                  (u[15] = d),
                  (u[16] = m),
                  (u[17] = e))
                : (e = u[17]),
              e
            )
          }
          return (
            u[18] !== d || u[19] !== m
              ? ((s = (0, l.jsxs)("div", {
                  className: "flex w-full max-w-[640px] flex-col items-center gap-6 px-6 text-center select-none",
                  children: [m, d],
                })),
                (u[18] = d),
                (u[19] = m),
                (u[20] = s))
              : (s = u[20]),
            s
          )
        },
      },
    )
  },
  lScd(e, t, r) {
    let l = (0, r("Nwp9").m3)("electron:codex-mobile-setup-step-debug-override", "auto")
    r.d(t, {}, { k: l })
  },
  tniZ(e, t, r) {
    var l = r("alUj"),
      c = r("niyd"),
      o = r("iRMi"),
      i = r("fo2r"),
      n = r("VsZQ"),
      a = r("fUne"),
      s = r("Ot7V"),
      u = r("wwME"),
      d = r("yGJW"),
      f = r("OWtl"),
      p = r("mrJ2")
    r.d(
      t,
      {},
      {
        h: function (e) {
          let t,
            r,
            h,
            g,
            y,
            x,
            m,
            C = (0, c.c)(31),
            {
              hostId: b,
              onAllowHost: w,
              onOpenChange: v,
              onSkip: A,
              onStartSetup: M,
              open: k,
              showAllowHostError: j,
              showStartSetupError: S,
              setupInProgress: E,
              step: N,
              waitingHeading: I,
            } = e,
            P = void 0 !== j && j,
            U = (0, i.gh)(f.u),
            T = (0, n.A)(),
            { platform: _ } = (0, u.V)()
          return (
            C[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = { "aria-describedby": void 0 }), (C[0] = t))
              : (t = C[0]),
            C[1] !== T || C[2] !== _ || C[3] !== N
              ? ((r = (function (e, t, r) {
                  switch (r) {
                    case "allow-host":
                      return e.formatMessage({
                        id: "codexMobile.setupDialog.allowHost.title",
                        defaultMessage: "Allow devices to control this computer?",
                      })
                    case "connected":
                      return e.formatMessage({
                        id: "codexMobile.setupDialog.connected.title",
                        defaultMessage: "You\u2019re connected",
                      })
                    case "initial":
                      return "macOS" !== t
                        ? e.formatMessage({
                            id: "codexMobile.setupDialog.initial.title.windows",
                            defaultMessage: "Connect a device to this PC",
                          })
                        : e.formatMessage({
                            id: "codexMobile.setupDialog.initial.title.desktop",
                            defaultMessage: "Connect a device to this Mac",
                          })
                    case "mfa-required":
                      return e.formatMessage({
                        id: "codexMobile.setupDialog.mfaRequired.title",
                        defaultMessage: "Turn on Multi-Factor Authentication",
                      })
                    case "waiting":
                      return e.formatMessage({
                        id: "codexMobile.setupDialog.waiting.title",
                        defaultMessage: "Approve on your device",
                      })
                  }
                })(T, _, N)),
                (C[1] = T),
                (C[2] = _),
                (C[3] = N),
                (C[4] = r))
              : (r = C[4]),
            C[5] !== r
              ? ((h = (0, l.jsx)(a.L3, { className: "sr-only", children: r })), (C[5] = r), (C[6] = h))
              : (h = C[6]),
            C[7] !== U || C[8] !== N
              ? ((g = (e) => {
                  ;((0, d.yy)(U, o.CodexRemoteControlOnboardingActionClicked, {
                    action: "continue_on_chatgpt",
                    step: N,
                    surface: "dialog",
                  }),
                    (0, s.PQ)({
                      event: e,
                      href: "https://chatgpt.com/#settings/Security?mfa_source=codex_remote",
                      initiator: "open_in_browser_bridge",
                      openTarget: "external-browser",
                    }))
                }),
                (C[7] = U),
                (C[8] = N),
                (C[9] = g))
              : (g = C[9]),
            C[10] !== v || C[11] !== U || C[12] !== N
              ? ((y = () => {
                  ;((0, d.yy)(U, o.CodexRemoteControlOnboardingActionClicked, {
                    action: "finish_setup",
                    step: N,
                    surface: "dialog",
                  }),
                    v(!1))
                }),
                (C[10] = v),
                (C[11] = U),
                (C[12] = N),
                (C[13] = y))
              : (y = C[13]),
            C[14] !== b ||
            C[15] !== w ||
            C[16] !== A ||
            C[17] !== M ||
            C[18] !== E ||
            C[19] !== P ||
            C[20] !== S ||
            C[21] !== N ||
            C[22] !== g ||
            C[23] !== y ||
            C[24] !== I
              ? ((x = (0, l.jsx)(p.f, {
                  hostId: b,
                  onAllowHost: w,
                  onContinueOnChatGPT: g,
                  onFinishSetup: y,
                  onSkip: A,
                  onStartSetup: M,
                  setupInProgress: E,
                  showAllowHostError: P,
                  showStartSetupError: S,
                  step: N,
                  variant: "dialog",
                  waitingHeading: I,
                })),
                (C[14] = b),
                (C[15] = w),
                (C[16] = A),
                (C[17] = M),
                (C[18] = E),
                (C[19] = P),
                (C[20] = S),
                (C[21] = N),
                (C[22] = g),
                (C[23] = y),
                (C[24] = I),
                (C[25] = x))
              : (x = C[25]),
            C[26] !== v || C[27] !== k || C[28] !== h || C[29] !== x
              ? ((m = (0, l.jsxs)(a.lG, {
                  open: k,
                  onOpenChange: v,
                  contentProps: t,
                  contentClassName: "max-h-[calc(100vh-32px)] overflow-y-auto",
                  size: "compact",
                  children: [h, x],
                })),
                (C[26] = v),
                (C[27] = k),
                (C[28] = h),
                (C[29] = x),
                (C[30] = m))
              : (m = C[30]),
            m
          )
        },
      },
    )
  },
  Oqel(e, t, r) {
    var l = r("alUj"),
      c = r("niyd"),
      o = r("iRMi"),
      i = r("wBBm"),
      n = r("fo2r"),
      a = r("AApV"),
      s = r("Uokk"),
      u = r("To5n"),
      d = r("ihPm"),
      f = r("OHD8k"),
      p = r("Ot7V"),
      h = r("yGJW"),
      g = r("xS4d"),
      y = r("jPTz"),
      x = r("fJ4f"),
      m = r("M03z"),
      C = r("W03G"),
      b = r("UIre"),
      w = r("OWtl"),
      v = r("kfGJ"),
      A = r("NVRI"),
      M = r("lScd"),
      k = r("tniZ"),
      j = r("mUEW"),
      S = r("fHok"),
      E = r("mrJ2")
    function N(e) {
      return e.clientId
    }
    function I(e) {
      let t,
        r,
        i,
        a,
        d,
        g,
        x,
        m = (0, c.c)(27),
        {
          onAllowHost: C,
          onFinishSetup: b,
          onSkip: v,
          onStartSetup: M,
          setupInProgress: k,
          showAllowHostError: j,
          showStartSetupError: S,
          step: N,
        } = e,
        I = (0, n.gh)(w.u),
        P = (0, u.Zp)()
      m[0] !== I || m[1] !== N
        ? ((t = (e) => {
            ;(0, h.yy)(I, o.CodexRemoteControlOnboardingActionClicked, { action: e, step: N, surface: "page" })
          }),
          (m[0] = I),
          (m[1] = N),
          (m[2] = t))
        : (t = m[2])
      let U = t
      return (
        m[3] !== N
          ? ((r =
              "allow-host" === N || "mfa-required" === N || "waiting" === N
                ? (0, l.jsx)(f.G.Header, {
                    children: (0, l.jsx)(A.J, {
                      start: (0, l.jsx)(s.A, {
                        id: "codexMobile.setupPage.remoteTitle",
                        defaultMessage: "Set up Remote",
                      }),
                    }),
                  })
                : null),
            (m[3] = N),
            (m[4] = r))
          : (r = m[4]),
        m[5] !== U
          ? ((i = (e) => {
              ;(U("continue_on_chatgpt"),
                (0, p.PQ)({
                  event: e,
                  href: "https://chatgpt.com/#settings/Security?mfa_source=codex_remote",
                  initiator: "open_in_browser_bridge",
                }))
            }),
            (m[5] = U),
            (m[6] = i))
          : (i = m[6]),
        m[7] !== b || m[8] !== U
          ? ((a = () => {
              ;(U("finish_setup"), b())
            }),
            (m[7] = b),
            (m[8] = U),
            (m[9] = a))
          : (a = m[9]),
        m[10] !== P || m[11] !== U
          ? ((d = () => {
              ;(U("manage_connections"), P((0, y.A)("control-this-mac")))
            }),
            (m[10] = P),
            (m[11] = U),
            (m[12] = d))
          : (d = m[12]),
        m[13] !== C ||
        m[14] !== v ||
        m[15] !== M ||
        m[16] !== k ||
        m[17] !== j ||
        m[18] !== S ||
        m[19] !== N ||
        m[20] !== i ||
        m[21] !== a ||
        m[22] !== d
          ? ((g = (0, l.jsx)(E.f, {
              onAllowHost: C,
              onContinueOnChatGPT: i,
              onFinishSetup: a,
              onManageConnections: d,
              onSkip: v,
              onStartSetup: M,
              setupInProgress: k,
              showAllowHostError: j,
              showStartSetupError: S,
              step: N,
              variant: "page",
            })),
            (m[13] = C),
            (m[14] = v),
            (m[15] = M),
            (m[16] = k),
            (m[17] = j),
            (m[18] = S),
            (m[19] = N),
            (m[20] = i),
            (m[21] = a),
            (m[22] = d),
            (m[23] = g))
          : (g = m[23]),
        m[24] !== r || m[25] !== g
          ? ((x = (0, l.jsxs)(l.Fragment, { children: [r, g] })), (m[24] = r), (m[25] = g), (m[26] = x))
          : (x = m[26]),
        x
      )
    }
    r.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            r,
            s,
            f,
            p,
            y,
            A,
            E,
            P,
            U,
            T,
            _,
            L,
            D,
            z,
            R,
            B,
            O,
            F,
            H = (0, c.c)(76),
            { initialStep: V, onClose: $, variant: q } = e,
            J = (0, n.gh)(w.u),
            W = (0, u.Zp)(),
            K = (0, a.useRef)(null),
            G = (0, n._U)(d.Zg, v.fI),
            Z = (0, n.Ul)(M.k) ?? "auto",
            Y = (0, n.Ul)(j.n6),
            [Q, X] = (0, a.useState)(V ?? null),
            [ee, et] = (0, a.useState)(null),
            er = (0, n.Ul)(g.dZ)
          H[0] !== G || H[1] !== Q || H[2] !== Y.data
            ? ((t = Q ?? (0, S.wh)({ remoteControlHostEnabled: G, hasEnrolledRemoteControlClient: Y.data })),
              (H[0] = G),
              (H[1] = Q),
              (H[2] = Y.data),
              (H[3] = t))
            : (t = H[3])
          let el = t,
            ec = (0, n._U)(x.zj, "waiting" === el),
            eo = (0, m.uz)(ec.data, er),
            ei = (0, n.Ul)(j.BM),
            en = "waiting" === el && (null == ee ? eo?.length : (0, m.rr)(eo, ee)) ? "connected" : el,
            ea = (0, n.Ul)(j.L_),
            es = "auto" !== Z ? Z : "mfa-required" === el && ea.data ? "allow-host" : en
          H[4] !== es || H[5] !== J || H[6] !== q
            ? ((r = (e) => {
                ;(0, h.yy)(J, o.CodexRemoteControlOnboardingActionClicked, { action: e, step: es, surface: q })
              }),
              (H[4] = es),
              (H[5] = J),
              (H[6] = q),
              (H[7] = r))
            : (r = H[7])
          let eu = r
          ;(H[8] !== es || H[9] !== J || H[10] !== q
            ? ((s = () => {
                let e = `${q}:${es}`
                K.current !== e &&
                  ((K.current = e), (0, h.yy)(J, o.CodexRemoteControlOnboardingStepViewed, { step: es, surface: q }))
              }),
              (f = [es, J, q]),
              (H[8] = es),
              (H[9] = J),
              (H[10] = q),
              (H[11] = s),
              (H[12] = f))
            : ((s = H[11]), (f = H[12])),
            (0, a.useEffect)(s, f),
            H[13] !== J ? ((p = () => (0, j.ZI)(J)), (H[13] = J), (H[14] = p)) : (p = H[14]),
            H[15] === Symbol.for("react.memo_cache_sentinel")
              ? ((y = (e) => {
                  X(e ? "mfa-required" : "allow-host")
                }),
                (H[15] = y))
              : (y = H[15]),
            H[16] !== p ? ((A = { mutationFn: p, onSuccess: y }), (H[16] = p), (H[17] = A)) : (A = H[17]))
          let ed = (0, i.n)(A)
          ;(H[18] !== J
            ? ((E = async () => {
                await (0, b.A)(J, v.fI, !0)
                let e = J.query.snapshot(x.y8)
                return (await e.invalidate({ exact: !0, refetchType: "none" }), e.fetch())
              }),
              (H[18] = J),
              (H[19] = E))
            : (E = H[19]),
            H[20] !== er
              ? ((P = (e) => {
                  ;(et(new Set((0, m.uz)(e, er)?.map(N))), X("waiting"))
                }),
                (H[20] = er),
                (H[21] = P))
              : (P = H[21]),
            H[22] !== J
              ? ((U = (e) => {
                  ;(0, C.l)(J, e)
                }),
                (H[22] = J),
                (H[23] = U))
              : (U = H[23]),
            H[24] !== U || H[25] !== E || H[26] !== P
              ? ((T = { mutationFn: E, onSuccess: P, onError: U }), (H[24] = U), (H[25] = E), (H[26] = P), (H[27] = T))
              : (T = H[27]))
          let ef = (0, i.n)(T)
          H[28] !== ef || H[29] !== eu
            ? ((_ = () => {
                ;(eu("allow_host"), ef.mutate())
              }),
              (H[28] = ef),
              (H[29] = eu),
              (H[30] = _))
            : (_ = H[30])
          let ep = _
          H[31] !== ef.error || H[32] !== ed.error || H[33] !== ei.error || H[34] !== ec.error || H[35] !== Y.error
            ? ((L = (0, S.QE)([Y.error, ec.error, ei.error, ed.error, ef.error])),
              (H[31] = ef.error),
              (H[32] = ed.error),
              (H[33] = ei.error),
              (H[34] = ec.error),
              (H[35] = Y.error),
              (H[36] = L))
            : (L = H[36])
          let eh = L
          ;(H[37] !== W || H[38] !== eh
            ? ((D = () => {
                eh && W("/login", { replace: !0 })
              }),
              (z = [W, eh]),
              (H[37] = W),
              (H[38] = eh),
              (H[39] = D),
              (H[40] = z))
            : ((D = H[39]), (z = H[40])),
            (0, a.useEffect)(D, z))
          let eg = ed.isPending || ef.isPending || ("required" === ei.data && ea.isLoading)
          H[41] !== ef.error || H[42] !== ef.isError
            ? ((R = ef.isError && !(0, C.o)(ef.error)), (H[41] = ef.error), (H[42] = ef.isError), (H[43] = R))
            : (R = H[43])
          let ey = R
          if (("auto" === Z && null == Q && G && Y.isLoading) || eh) return null
          if ("dialog" === q) {
            let e, t, r, c
            return (
              H[44] !== $
                ? ((e = (e) => {
                    e || $()
                  }),
                  (H[44] = $),
                  (H[45] = e))
                : (e = H[45]),
              H[46] !== $ || H[47] !== eu
                ? ((t = () => {
                    ;(eu("skip"), $())
                  }),
                  (H[46] = $),
                  (H[47] = eu),
                  (H[48] = t))
                : (t = H[48]),
              H[49] !== ed || H[50] !== eu
                ? ((r = () => {
                    ;(eu("start_setup"), ed.mutate())
                  }),
                  (H[49] = ed),
                  (H[50] = eu),
                  (H[51] = r))
                : (r = H[51]),
              H[52] !== ep ||
              H[53] !== ed.isError ||
              H[54] !== es ||
              H[55] !== eg ||
              H[56] !== ey ||
              H[57] !== e ||
              H[58] !== t ||
              H[59] !== r
                ? ((c = (0, l.jsx)(k.h, {
                    open: !0,
                    showAllowHostError: ey,
                    showStartSetupError: ed.isError,
                    setupInProgress: eg,
                    step: es,
                    onAllowHost: ep,
                    onOpenChange: e,
                    onSkip: t,
                    onStartSetup: r,
                  })),
                  (H[52] = ep),
                  (H[53] = ed.isError),
                  (H[54] = es),
                  (H[55] = eg),
                  (H[56] = ey),
                  (H[57] = e),
                  (H[58] = t),
                  (H[59] = r),
                  (H[60] = c))
                : (c = H[60]),
              c
            )
          }
          return (
            H[61] !== $ || H[62] !== eu
              ? ((B = () => {
                  ;(eu("skip"), $())
                }),
                (H[61] = $),
                (H[62] = eu),
                (H[63] = B))
              : (B = H[63]),
            H[64] !== ed || H[65] !== eu
              ? ((O = () => {
                  ;(eu("start_setup"), ed.mutate())
                }),
                (H[64] = ed),
                (H[65] = eu),
                (H[66] = O))
              : (O = H[66]),
            H[67] !== ep ||
            H[68] !== ed.isError ||
            H[69] !== $ ||
            H[70] !== es ||
            H[71] !== eg ||
            H[72] !== ey ||
            H[73] !== B ||
            H[74] !== O
              ? ((F = (0, l.jsx)(I, {
                  showAllowHostError: ey,
                  showStartSetupError: ed.isError,
                  setupInProgress: eg,
                  step: es,
                  onAllowHost: ep,
                  onFinishSetup: $,
                  onSkip: B,
                  onStartSetup: O,
                })),
                (H[67] = ep),
                (H[68] = ed.isError),
                (H[69] = $),
                (H[70] = es),
                (H[71] = eg),
                (H[72] = ey),
                (H[73] = B),
                (H[74] = O),
                (H[75] = F))
              : (F = H[75]),
            F
          )
        },
      },
    )
  },
  AtE1(e, t, r) {
    r.d(t, { xc: () => u, tj: () => d, D5: () => f })
    var l = r("alUj"),
      c = r("niyd"),
      o = r("on57"),
      i = r("Uokk"),
      n = r.p + "assets/page-artwork-background.0401217ae2.png",
      a = r("ygO2")
    let s = new Map([
      ["bottom-right", "object-right-bottom"],
      ["center", "object-center"],
      ["right", "object-right"],
    ])
    function u(e) {
      let t,
        r,
        i,
        a,
        u,
        d = (0, c.c)(13),
        { artworkAlignment: f, artworkSrc: p, children: h, footer: g } = e,
        y = void 0 === f ? "center" : f
      return (
        d[0] !== h
          ? ((t = (0, l.jsx)("div", {
              className: "flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-6 py-12",
              children: h,
            })),
            (d[0] = h),
            (d[1] = t))
          : (t = d[1]),
        d[2] !== g
          ? ((r =
              null != g
                ? (0, l.jsx)("div", { className: "flex shrink-0 justify-center px-6 pb-6", children: g })
                : null),
            (d[2] = g),
            (d[3] = r))
          : (r = d[3]),
        d[4] !== t || d[5] !== r
          ? ((i = (0, l.jsxs)("div", {
              className: "relative flex min-w-0 flex-1 basis-0 flex-col overflow-hidden",
              children: [t, r],
            })),
            (d[4] = t),
            (d[5] = r),
            (d[6] = i))
          : (i = d[6]),
        d[7] !== y || d[8] !== p
          ? ((a =
              null != p
                ? (0, l.jsx)("div", {
                    className: "hidden min-h-0 min-w-0 flex-1 basis-0 p-3 lg:block",
                    children: (0, l.jsx)("div", {
                      className: "relative h-full w-full overflow-hidden rounded-xl bg-cover bg-center",
                      style: { backgroundImage: `url(${n})` },
                      children: (0, l.jsx)("img", {
                        alt: "",
                        "aria-hidden": !0,
                        className: (0, o.A)("absolute inset-0 h-full w-full object-contain", s.get(y)),
                        src: p,
                      }),
                    }),
                  })
                : null),
            (d[7] = y),
            (d[8] = p),
            (d[9] = a))
          : (a = d[9]),
        d[10] !== i || d[11] !== a
          ? ((u = (0, l.jsxs)("div", {
              className: "flex h-full min-h-0 w-full overflow-hidden bg-surface",
              children: [i, a],
            })),
            (d[10] = i),
            (d[11] = a),
            (d[12] = u))
          : (u = d[12]),
        u
      )
    }
    function d(e) {
      let t,
        r = (0, c.c)(2),
        { artworkSrc: o } = e
      return (
        r[0] !== o
          ? ((t = (0, l.jsx)("div", {
              className: "relative h-[214px] overflow-hidden",
              children: (0, l.jsx)("img", {
                alt: "",
                "aria-hidden": !0,
                className: "h-full w-full object-cover",
                src: o,
              }),
            })),
            (r[0] = o),
            (r[1] = t))
          : (t = r[1]),
        t
      )
    }
    function f(e) {
      let t,
        r,
        n,
        s = (0, c.c)(6),
        { className: u, onManageConnections: d } = e
      return (
        s[0] !== u ? ((t = (0, o.A)("justify-center", u)), (s[0] = u), (s[1] = t)) : (t = s[1]),
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)(i.A, {
              id: "codexMobile.setupPage.connected.manageConnections",
              defaultMessage: "Manage connections",
            })),
            (s[2] = r))
          : (r = s[2]),
        s[3] !== d || s[4] !== t
          ? ((n = (0, l.jsx)(a.$, { color: "ghost", size: "large", className: t, onClick: d, children: r })),
            (s[3] = d),
            (s[4] = t),
            (s[5] = n))
          : (n = s[5]),
        n
      )
    }
  },
  fHok(e, t, r) {
    var l = r("fO4j")
    function c(e) {
      switch (e) {
        case "disabled":
        case "errored":
          return !0
        case "connecting":
        case "connected":
          return !1
      }
    }
    r.d(
      t,
      {},
      {
        Pl: function ({ isMfaSetupRequiredError: e, mfaSetupRequired: t, remoteControlStatus: r }) {
          return c(r) || e ? "initial" : t ? "mfa-required" : void 0
        },
        QE: function (e) {
          return e.some((e) => e instanceof l.Bu)
        },
        wh: function ({ remoteControlHostEnabled: e, hasEnrolledRemoteControlClient: t }) {
          return e ? (t ? "connected" : "waiting") : "initial"
        },
        zV: function ({
          initialRemoteControlStatus: e,
          isMfaSetupRequiredError: t,
          mfaSetupRequired: r,
          remoteControlStatus: l,
          setupStepDebugOverride: o,
        }) {
          return t || !!r || c(l) || c(e) || "auto" !== o
        },
      },
    )
  },
  mrJ2(e, t, r) {
    r.d(t, { T: () => ef, f: () => ed })
    var l = r("alUj"),
      c = r("niyd"),
      o = r("AApV"),
      i = r.p + "assets/dialog-artwork-allow-host.d6b9f88d69.png",
      n = r.p + "assets/dialog-artwork-connected.99ed648e05.png",
      a = r.p + "assets/dialog-artwork-initial.d9708caec4.png",
      s = r.p + "assets/dialog-artwork-mfa.280b39eebb.png",
      u = r.p + "assets/dialog-artwork-waiting-computer.a9016ce161.png",
      d = r.p + "assets/dialog-artwork-waiting-phone.6afce1903a.png",
      f = r.p + "assets/page-artwork-allow-host.82818d35f8.png",
      p = r.p + "assets/page-artwork-mfa.7f07331bfd.png",
      h = r.p + "assets/page-artwork-waiting.3e0335a910.png",
      g = r.p + "assets/page-artwork-shared.ce27a86a28.png",
      y = r("xvF4")
    let x = (0, y.a)({
      name: "chrome-logo-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.625, y: 1.625, width: 16.75, height: 16.75 },
        visualBounds: { x: 1.625, y: 1.625, width: 16.75, height: 16.75 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.625, y: 1.625, width: 16.75, height: 16.75 },
        center: { x: 10, y: 10 },
        insets: { top: 1.625, right: 1.625, bottom: 1.625, left: 1.625 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 1.625c4.625 0 8.375 3.75 8.375 8.375 0 4.625-3.75 8.375-8.375 8.375-4.625 0-8.375-3.75-8.375-8.375 0-4.625 3.75-8.375 8.375-8.375zM13.23438 7.875c0.40625 0.60938 0.64062 1.34375 0.64062 2.125 0 0.625-0.14062 1.20313-0.40625 1.71875-0.01562 0.04688-0.03125 0.07813-0.04687 0.10938l-2.75 4.76562c3.34375-0.34375 5.95312-3.15625 5.95312-6.59375 0-0.75-0.125-1.45312-0.34375-2.125h-3.04687zM3.95313 7.28125c-0.375 0.82813-0.57813 1.75-0.57813 2.71875 0 3.21875 2.29688 5.89063 5.32813 6.5l1.51562-2.625c-0.07812 0-0.14062 0-0.21875 0-1.35937 0-2.5625-0.70312-3.25-1.78125-0.03125-0.01562-0.04687-0.04687-0.0625-0.07812l-2.73437-4.73438zM10 7.875c-1.17187 0-2.125 0.95313-2.125 2.125 0 1.17188 0.95313 2.125 2.125 2.125 1.17188 0 2.125-0.95312 2.125-2.125 0-1.17187-0.95312-2.125-2.125-2.125zM10 3.375c-1.98437 0-3.76562 0.875-4.98437 2.25l1.51562 2.625c0.64063-1.25 1.95313-2.125 3.46875-2.125h5.375c-1.20312-1.67187-3.15625-2.75-5.375-2.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var m = r("OaxY")
    let C = (0, y.a)({
        name: "desktop-badge-lock-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.84668, y: 1.260742, width: 16.330078, height: 16.90332 },
          visualBounds: { x: 1.84668, y: 1.260742, width: 16.330078, height: 16.90332 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.84668, y: 1.260742, width: 16.330078, height: 16.90332 },
          center: { x: 10.011719, y: 9.712402 },
          insets: { top: 1.260742, right: 1.823242, bottom: 1.835938, left: 1.84668 },
          anchors: {
            frame: { x: 10, y: 10 },
            ink: { x: 10.011719, y: 9.712402 },
            foreground: { x: 10.011719, y: 9.712402 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M6.48438 3.5c0.35937 0 0.65625 0.29688 0.65625 0.67188 0 0.35937-0.29688 0.65625-0.65625 0.65625h-2.3125c-0.54688 0-1 0.45312-1 1v7.09375c0 0.54687 0.45312 1 1 1h2.90625c0.01562 0 0.01562 0 0.01562 0 0 0 0 0 0.01563 0h5.8125c0 0 0 0 0 0 0.01562 0 0.01562 0 0.01562 0h2.90625c0.54688 0 1-0.45313 1-1v-0.21875c0-0.35938 0.29688-0.65625 0.67188-0.65625 0.35937 0 0.65625 0.29687 0.65625 0.65625v0.21875c0 1.28125-1.04688 2.32812-2.32813 2.32812h-2.25v1.75c0 0.64063-0.51562 1.17188-1.17187 1.17188h-4.82813c-0.64062 0-1.15625-0.53125-1.15625-1.17188v-1.75h-2.26562c-1.28125 0-2.32813-1.04687-2.32813-2.32812v-7.09375c0-1.28125 1.04688-2.32813 2.32813-2.32813h2.3125zM7.76563 16.82813h4.5v-1.57813h-4.5v1.57813z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M13.04688 1.26563c1.625 0 2.95312 1.28125 3.03125 2.90625 0.03125 0 0.0625 0.01562 0.09375 0.03125 0.57812 0.1875 1.04687 0.64062 1.23437 1.21875 0.09375 0.3125 0.09375 0.6875 0.09375 1.09375v2.1875c0 0.40625 0 0.78125-0.09375 1.09375-0.1875 0.57812-0.65625 1.03125-1.23437 1.21875-0.23438 0.07812-0.5 0.09375-0.79688 0.09375h-4.67187c-0.29688 0-0.54688-0.01563-0.79688-0.09375-0.57812-0.1875-1.03125-0.64063-1.21875-1.21875-0.07812-0.23438-0.09375-0.5-0.09375-0.79688v-2.78125c0-0.29687 0.01563-0.5625 0.09375-0.79687 0.1875-0.57813 0.64063-1.03125 1.21875-1.21875 0.04688-0.01563 0.07813-0.03125 0.10938-0.03125 0.0625-1.625 1.39062-2.90625 3.03125-2.90625zM11 5.4375c-0.51562 0-0.60937 0-0.67187 0.03125-0.1875 0.04688-0.32813 0.1875-0.375 0.375-0.03125 0.0625-0.03125 0.15625-0.03125 0.67188v2.1875c0 0.51562 0 0.60937 0.03125 0.67187 0.04687 0.1875 0.1875 0.32813 0.375 0.375 0.0625 0.03125 0.15625 0.03125 0.67187 0.03125h4.07813c0.51562 0 0.625 0 0.6875-0.03125 0.17187-0.04687 0.3125-0.1875 0.375-0.375 0.01562-0.0625 0.03125-0.15625 0.03125-0.67187v-2.1875c0-0.51563-0.01563-0.60938-0.03125-0.67188-0.0625-0.1875-0.20313-0.32812-0.375-0.375-0.0625-0.03125-0.17188-0.03125-0.6875-0.03125h-4.07813zM13.04688 2.59375c-0.875 0-1.59375 0.65625-1.6875 1.51563h3.375c-0.09375-0.85938-0.8125-1.51563-1.6875-1.51563z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      b = (0, y.a)({
        name: "moon-sun-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.834961, y: 1.000977, width: 17.166016, height: 17.163086 },
          visualBounds: { x: 1.834961, y: 1.000977, width: 17.166016, height: 17.163086 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.834961, y: 1.000977, width: 17.166016, height: 17.163086 },
          center: { x: 10.417969, y: 9.58252 },
          insets: { top: 1.000977, right: 0.999023, bottom: 1.835937, left: 1.834961 },
          anchors: {
            frame: { x: 10, y: 10 },
            ink: { x: 10.417969, y: 9.58252 },
            foreground: { x: 10.417969, y: 9.58252 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M6.96875 5.1875c0.25-0.0625 0.5 0.01563 0.67188 0.21875 0.15625 0.1875 0.20312 0.45313 0.10937 0.67188-0.23437 0.57812-0.35937 1.1875-0.35937 1.84375 0 2.67187 2.17187 4.85937 4.85937 4.85937 0.59375 0 1.15625-0.10937 1.6875-0.3125 0.23438-0.07812 0.5-0.03125 0.67188 0.14063 0.1875 0.17187 0.26562 0.42187 0.20312 0.65625-0.76562 2.84375-3.51562 4.90625-6.42187 4.90625-3.42188-0.01563-6.5625-2.78125-6.5625-6.4375 0-1.51563 0.42187-2.95313 1.29687-4.10938 0.875-1.17187 2.17188-2.03125 3.84375-2.4375zM6.15625 6.875c-0.84375 0.375-1.5 0.90625-1.96875 1.54688-0.67187 0.89062-1.01562 2.03125-1.01562 3.3125 0 2.85937 2.46875 5.09375 5.21875 5.09375 1.90625 0 3.75-1.125 4.67187-2.78125-0.26562 0.04687-0.53125 0.0625-0.8125 0.0625-3.42187 0-6.1875-2.78125-6.1875-6.1875 0-0.35938 0.03125-0.71875 0.09375-1.04688z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M10 5.17188c2.67188 0 4.82813 2.15625 4.82813 4.82812 0 0.35938-0.29688 0.65625-0.65625 0.67188-0.375 0-0.67188-0.3125-0.67188-0.67188 0-1.9375-1.5625-3.5-3.5-3.5-0.375 0-0.67187-0.29687-0.67187-0.67187 0-0.35938 0.29687-0.65625 0.67187-0.65625z" fill="currentColor"/> <path d="M18.34375 9.32813c0.35938 0 0.65625 0.29687 0.65625 0.67187 0 0.35938-0.29687 0.65625-0.67187 0.65625h-1.25c-0.35938 0-0.65625-0.29687-0.65625-0.65625 0-0.375 0.29687-0.67187 0.67187-0.67187h1.25z" fill="currentColor"/> <path d="M15.42188 3.64063c0.26562-0.26563 0.6875-0.26563 0.9375 0 0.26562 0.25 0.26562 0.67187 0 0.9375l-0.75 0.76562c-0.26563 0.25-0.6875 0.25-0.95313 0-0.25-0.26562-0.25-0.6875 0-0.95312l0.76563-0.75z" fill="currentColor"/> <path d="M10 1c0.375 0 0.67188 0.29688 0.67188 0.67188v1.25c0 0.35937-0.29688 0.65625-0.67188 0.65625-0.375 0-0.67187-0.29688-0.67187-0.65625v-1.25c0-0.375 0.29687-0.67188 0.67187-0.67188z" fill="currentColor"/>',
        ],
      })
    var w = r("NLx4"),
      v = r("on57"),
      A = r("VsZQ"),
      M = r("Uokk"),
      k = r("aTcy"),
      j = r("ygO2"),
      S = r("Ot7V"),
      E = r("HOLv"),
      N = r("F0xz"),
      I = r("wwME"),
      P = r("xkns"),
      U = r("AWNZ"),
      T = r("ZEx5"),
      _ = r("wp6O"),
      L = r("AtE1"),
      D = r("wBBm"),
      z = r("i5ac"),
      R = r.n(z),
      B = r("fo2r"),
      O = r("meUz"),
      F = r("Haiv"),
      H = r("NYUO"),
      V = r("IIEq"),
      $ = r("jWaO"),
      q = r("rO8L"),
      J = r("a0aG"),
      W = r("Yewb"),
      K = r("ugfi"),
      G = r("Epxj"),
      Z = r("ueue"),
      Y = r("OWtl"),
      Q = r("dWmd"),
      X = r("RxZZ"),
      ee = r("kfGJ"),
      et = r("hZax"),
      er = r("RHhA")
    function el(e) {
      let { plugin: t } = e
      return t.id === O.POp
    }
    function ec(e) {
      let { plugin: t } = e
      return t.id
    }
    function eo(e) {
      let t,
        r,
        o,
        i,
        n,
        a,
        s,
        u,
        d,
        f,
        p,
        h,
        g,
        y = (0, c.c)(54),
        { onFinishSetup: S, onManageConnections: U, variant: z } = e,
        eo = (0, A.A)(),
        { platform: ea } = (0, I.V)(),
        es = (function () {
          let e,
            t,
            r,
            l,
            o,
            i,
            n,
            a,
            s,
            u,
            d,
            f,
            p,
            h,
            g,
            y,
            x,
            m,
            C,
            b,
            w = (0, c.c)(66),
            v = (0, B.gh)(Y.u),
            { platform: A } = (0, I.V)(),
            M = (0, et.Zj)("410065390")
          w[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = { hostId: ee.fI }), (w[0] = e)) : (e = w[0])
          let k = (0, V.H)(e),
            j = k.available,
            S = (0, X.iK)(O.Szl.keepRemoteControlAwakeWhilePluggedIn),
            E = (0, B._U)(H.I, ee.fI),
            N = (0, B.Ul)(Q.WP)
          w[1] !== v.query ? ((t = v.query.snapshot(Q.WP)), (w[1] = v.query), (w[2] = t)) : (t = w[2])
          let P = t
          w[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = { hostId: ee.fI, enabled: !0 }), (w[3] = r))
            : (r = w[3])
          let U = (0, q.J)(r)
          w[4] !== U ? ((l = { hostId: ee.fI, enabled: U }), (w[4] = U), (w[5] = l)) : (l = w[5])
          let T = (0, $.J)(l)
          ;(w[6] === Symbol.for("react.memo_cache_sentinel") ? ((o = []), (w[6] = o)) : (o = w[6]),
            w[7] !== U ? ((i = { hostId: ee.fI, roots: o, enabled: U }), (w[7] = U), (w[8] = i)) : (i = w[8]))
          let { data: _, isLoading: L, refetch: z } = (0, G.Kj)(i)
          w[9] !== U
            ? ((n = { hostId: ee.fI, marketplaceKind: "local", enabled: U }), (w[9] = U), (w[10] = n))
            : (n = w[10])
          let { data: eo, isLoading: ei, refetch: en } = (0, Z.y$)(n)
          if (
            w[11] !== L ||
            w[12] !== ei ||
            w[13] !== k.available ||
            w[14] !== k.isLoading ||
            w[15] !== T.available ||
            w[16] !== T.isLoading ||
            w[17] !== _ ||
            w[18] !== U ||
            w[19] !== eo ||
            w[20] !== z ||
            w[21] !== en
          ) {
            var ea
            let e,
              t = (0, Z.PM)({
                plugins: U
                  ? (0, Z.Qc)({ buildFlavor: (0, er.t)(), plugins: R()([...(_ ?? []), ...(eo ?? [])], ec) })
                  : [],
                isComputerUseAvailable: k.available,
                isExternalBrowserUseAvailable: T.available,
                isInAppBrowserUseAvailable: !1,
                isMessagesAvailable: !1,
              })
            ;((a = L || ei || k.isLoading || T.isLoading),
              w[27] !== z || w[28] !== en
                ? ((e = async () => {
                    await Promise.all([z(), en()])
                  }),
                  (w[27] = z),
                  (w[28] = en),
                  (w[29] = e))
                : (e = w[29]),
              (d = e),
              (u = t.find(el) ?? null),
              (s = u?.plugin.installed === !0 && u.plugin.enabled),
              (ea = t),
              (f =
                (O.x1u.isInternal((0, er.t)()) ? [O.DVx.chromeInternal, O.DVx.chromeDev, O.DVx.chrome] : [O.DVx.chrome])
                  .map((e) => ea.find(({ plugin: t }) => t.id === e))
                  .find((e) => null != e) ?? null),
              (w[11] = L),
              (w[12] = ei),
              (w[13] = k.available),
              (w[14] = k.isLoading),
              (w[15] = T.available),
              (w[16] = T.isLoading),
              (w[17] = _),
              (w[18] = U),
              (w[19] = eo),
              (w[20] = z),
              (w[21] = en),
              (w[22] = a),
              (w[23] = s),
              (w[24] = u),
              (w[25] = d),
              (w[26] = f))
          } else ((a = w[22]), (s = w[23]), (u = w[24]), (d = w[25]), (f = w[26]))
          let es = f
          w[30] === Symbol.for("react.memo_cache_sentinel") ? ((p = { hostId: ee.fI }), (w[30] = p)) : (p = w[30])
          let { pendingPluginId: eu, setPluginEnabled: ed } = (0, K.zQ)(p),
            { installPlugin: ef, status: ep } = (0, W.XY)()
          w[31] !== ep ? ((h = (0, W.on)(ep, { hostId: ee.fI })), (w[31] = ep), (w[32] = h)) : (h = w[32])
          let eh = h
          w[33] !== P
            ? ((g = {
                mutationFn: Q._o,
                onSuccess: (e) => {
                  P.setData((t) => ({
                    computerIconDataURL: t?.computerIconDataURL ?? null,
                    enabled: e,
                    lockIconDataURL: t?.lockIconDataURL ?? null,
                  }))
                },
              }),
              (w[33] = P),
              (w[34] = g))
            : (g = w[34])
          let eg = (0, D.n)(g),
            ey = "macOS" === A && s && E && N.data?.enabled != null
          w[35] !== u || w[36] !== ef || w[37] !== N.data?.enabled || w[38] !== d || w[39] !== ed || w[40] !== eg
            ? ((y = (e) => {
                if (null != u) {
                  if (!u.plugin.installed) {
                    e && ef(u, { hostId: ee.fI, marketplaceAnalytics: J.F.settings, onSuccess: d })
                    return
                  }
                  if (!e && N.data?.enabled)
                    return void eg.mutate(!1, {
                      onSuccess: (e) => {
                        !1 === e && ed({ enabled: !1, pluginDisplayName: (0, F.V)(u), pluginId: u.plugin.id })
                      },
                    })
                  ed({ enabled: e, pluginDisplayName: (0, F.V)(u), pluginId: u.plugin.id })
                }
              }),
              (w[35] = u),
              (w[36] = ef),
              (w[37] = N.data?.enabled),
              (w[38] = d),
              (w[39] = ed),
              (w[40] = eg),
              (w[41] = y))
            : (y = w[41])
          let ex = y
          w[42] !== es || w[43] !== ef || w[44] !== d || w[45] !== ed
            ? ((x = (e) => {
                if (null != es) {
                  if (!es.plugin.installed) {
                    e && ef(es, { hostId: ee.fI, marketplaceAnalytics: J.F.settings, onSuccess: d })
                    return
                  }
                  ed({ enabled: e, pluginDisplayName: (0, F.V)(es), pluginId: es.plugin.id })
                }
              }),
              (w[42] = es),
              (w[43] = ef),
              (w[44] = d),
              (w[45] = ed),
              (w[46] = x))
            : (x = w[46])
          let em = x,
            eC = es?.plugin.installed === !0 && es.plugin.enabled,
            eb = a || null == es || eh || eu === es.plugin.id,
            ew = a || null == u || eh || eg.isPending || eu === u.plugin.id,
            ev = S ?? !1,
            eA = N.data?.enabled ?? !1,
            eM = !s || N.isLoading || eg.isPending
          return (
            w[47] !== v
              ? ((m = (e) => {
                  ;(0, X.gc)(v, O.Szl.keepRemoteControlAwakeWhilePluggedIn, e)
                }),
                (w[47] = v),
                (w[48] = m))
              : (m = w[48]),
            w[49] !== eg
              ? ((C = (e) => {
                  eg.mutate(e)
                }),
                (w[49] = eg),
                (w[50] = C))
              : (C = w[50]),
            w[51] !== s ||
            w[52] !== em ||
            w[53] !== ex ||
            w[54] !== M ||
            w[55] !== j ||
            w[56] !== ey ||
            w[57] !== eC ||
            w[58] !== eb ||
            w[59] !== ew ||
            w[60] !== ev ||
            w[61] !== eA ||
            w[62] !== eM ||
            w[63] !== m ||
            w[64] !== C
              ? ((b = {
                  chromeExtensionEnabled: eC,
                  chromeExtensionToggleDisabled: eb,
                  computerUseEnabled: s,
                  computerUseToggleDisabled: ew,
                  keepComputerAwake: ev,
                  keepComputerAwakeToggleDisabled: !1,
                  lockedComputerUseEnabled: eA,
                  lockedComputerUseToggleDisabled: eM,
                  onChromeExtensionEnabledChange: em,
                  onComputerUseEnabledChange: ex,
                  onKeepComputerAwakeChange: m,
                  onLockedComputerUseEnabledChange: C,
                  showChromeExtensionSetup: M,
                  showComputerUseSetup: j,
                  showKeepComputerAwake: !0,
                  showLockedComputerUse: ey,
                }),
                (w[51] = s),
                (w[52] = em),
                (w[53] = ex),
                (w[54] = M),
                (w[55] = j),
                (w[56] = ey),
                (w[57] = eC),
                (w[58] = eb),
                (w[59] = ew),
                (w[60] = ev),
                (w[61] = eA),
                (w[62] = eM),
                (w[63] = m),
                (w[64] = C),
                (w[65] = b))
              : (b = w[65]),
            b
          )
        })(),
        eu = "page" === z ? T.t : "div"
      ;(y[0] !== z
        ? ((t = "page" === z ? (0, l.jsx)(P.A, { className: "size-11 text-default" }) : void 0), (y[0] = z), (y[1] = t))
        : (t = y[1]),
        y[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)(M.A, {
              id: "codexMobile.setupDialog.connected.heading",
              defaultMessage: "You\u2019re connected",
            })),
            (o = (0, l.jsx)(M.A, {
              id: "codexMobile.setupDialog.connected.description",
              defaultMessage: "Make the most out of your new connection. You can change these later in Settings.",
            })),
            (y[2] = r),
            (y[3] = o))
          : ((r = y[2]), (o = y[3])))
      let ed = "dialog" === z ? "flex w-full flex-col gap-2" : "w-full max-w-[400px] text-start"
      ;(y[4] !== es.keepComputerAwake ||
      y[5] !== es.keepComputerAwakeToggleDisabled ||
      y[6] !== es.onKeepComputerAwakeChange ||
      y[7] !== es.showKeepComputerAwake ||
      y[8] !== eo ||
      y[9] !== ea ||
      y[10] !== z
        ? ((i = es.showKeepComputerAwake
            ? (0, l.jsx)(en, {
                icon: es.keepComputerAwake
                  ? (0, l.jsx)(E.I, { "aria-hidden": !1, asset: w.j })
                  : (0, l.jsx)(E.I, { "aria-hidden": !1, asset: b }),
                variant: z,
                title:
                  "macOS" !== ea
                    ? (0, l.jsx)(M.A, {
                        id: "codexMobile.setupDialog.connected.keepAwake.title.windows",
                        defaultMessage: "Keep this PC awake",
                      })
                    : (0, l.jsx)(M.A, {
                        id: "codexMobile.setupDialog.connected.keepAwake.title",
                        defaultMessage: "Keep this Mac awake",
                      }),
                description: (0, l.jsx)(M.A, {
                  id: "codexMobile.setupDialog.connected.keepAwake.description",
                  defaultMessage: "Prevent sleep when this computer is plugged in and remote access is enabled",
                }),
                trailing: (0, l.jsx)(N.l, {
                  checked: es.keepComputerAwake,
                  disabled: es.keepComputerAwakeToggleDisabled,
                  ariaLabel:
                    "macOS" !== ea
                      ? eo.formatMessage({
                          id: "codexMobile.setupDialog.connected.keepAwake.toggle.windows",
                          defaultMessage: "Keep this PC awake",
                        })
                      : eo.formatMessage({
                          id: "codexMobile.setupDialog.connected.keepAwake.toggle",
                          defaultMessage: "Keep this Mac awake",
                        }),
                  onChange: es.onKeepComputerAwakeChange,
                }),
              })
            : null),
          (y[4] = es.keepComputerAwake),
          (y[5] = es.keepComputerAwakeToggleDisabled),
          (y[6] = es.onKeepComputerAwakeChange),
          (y[7] = es.showKeepComputerAwake),
          (y[8] = eo),
          (y[9] = ea),
          (y[10] = z),
          (y[11] = i))
        : (i = y[11]),
        y[12] !== es.computerUseEnabled ||
        y[13] !== es.computerUseToggleDisabled ||
        y[14] !== es.lockedComputerUseEnabled ||
        y[15] !== es.lockedComputerUseToggleDisabled ||
        y[16] !== es.onComputerUseEnabledChange ||
        y[17] !== es.onLockedComputerUseEnabledChange ||
        y[18] !== es.showComputerUseSetup ||
        y[19] !== es.showLockedComputerUse ||
        y[20] !== eo ||
        y[21] !== ea ||
        y[22] !== z
          ? ((n =
              es.showComputerUseSetup && es.showLockedComputerUse
                ? (0, l.jsx)(en, {
                    icon: (0, l.jsx)(E.I, { "aria-hidden": !1, asset: C }),
                    variant: z,
                    title: (0, l.jsx)(M.A, {
                      id: "codexMobile.setupDialog.connected.lockedComputerUse.title",
                      defaultMessage: "Use your Mac apps while locked",
                    }),
                    description: (0, l.jsx)(M.A, {
                      id: "codexMobile.setupDialog.connected.lockedComputerUse.description",
                      defaultMessage: "Control Mac apps from your phone. <a>Learn more</a>",
                      values: {
                        a: (e) =>
                          (0, l.jsx)("a", {
                            className: "inline-flex text-link-primary!",
                            href: k.DU,
                            target: "_blank",
                            rel: "noreferrer",
                            onClick: "dialog" === z ? ei : void 0,
                            children: e,
                          }),
                      },
                    }),
                    trailing: (0, l.jsx)(N.l, {
                      checked: es.lockedComputerUseEnabled,
                      disabled: es.lockedComputerUseToggleDisabled,
                      ariaLabel: eo.formatMessage({
                        id: "codexMobile.setupDialog.connected.lockedComputerUse.toggle",
                        defaultMessage: "Use your Mac apps while locked",
                      }),
                      onChange: es.onLockedComputerUseEnabledChange,
                    }),
                  })
                : es.showComputerUseSetup
                  ? (0, l.jsx)(en, {
                      icon: (0, l.jsx)(E.I, { "aria-hidden": !1, asset: m.h }),
                      variant: z,
                      title: (0, l.jsx)(M.A, {
                        id: "codexMobile.setupDialog.connected.computerUse.title",
                        defaultMessage: "Enable computer use",
                      }),
                      description:
                        "macOS" !== ea
                          ? (0, l.jsx)(M.A, {
                              id: "codexMobile.setupDialog.connected.computerUse.description.windows",
                              defaultMessage: "Let ChatGPT control apps on your PC",
                            })
                          : (0, l.jsx)(M.A, {
                              id: "codexMobile.setupDialog.connected.computerUse.description",
                              defaultMessage: "Let ChatGPT control apps on your Mac",
                            }),
                      trailing: (0, l.jsx)(N.l, {
                        checked: es.computerUseEnabled,
                        disabled: es.computerUseToggleDisabled,
                        ariaLabel: eo.formatMessage({
                          id: "codexMobile.setupDialog.connected.computerUse.toggle",
                          defaultMessage: "Enable computer use",
                        }),
                        onChange: es.onComputerUseEnabledChange,
                      }),
                    })
                  : null),
            (y[12] = es.computerUseEnabled),
            (y[13] = es.computerUseToggleDisabled),
            (y[14] = es.lockedComputerUseEnabled),
            (y[15] = es.lockedComputerUseToggleDisabled),
            (y[16] = es.onComputerUseEnabledChange),
            (y[17] = es.onLockedComputerUseEnabledChange),
            (y[18] = es.showComputerUseSetup),
            (y[19] = es.showLockedComputerUse),
            (y[20] = eo),
            (y[21] = ea),
            (y[22] = z),
            (y[23] = n))
          : (n = y[23]),
        y[24] !== es.chromeExtensionEnabled ||
        y[25] !== es.chromeExtensionToggleDisabled ||
        y[26] !== es.onChromeExtensionEnabledChange ||
        y[27] !== es.showChromeExtensionSetup ||
        y[28] !== eo ||
        y[29] !== z
          ? ((a = es.showChromeExtensionSetup
              ? (0, l.jsx)(en, {
                  icon: (0, l.jsx)(E.I, { "aria-hidden": !1, asset: x }),
                  variant: z,
                  title: (0, l.jsx)(M.A, {
                    id: "codexMobile.setupDialog.connected.chromeExtension.title",
                    defaultMessage: "Set up Chrome extension",
                  }),
                  description: (0, l.jsx)(M.A, {
                    id: "codexMobile.setupDialog.connected.chromeExtension.description",
                    defaultMessage: "Let ChatGPT navigate websites and fill out forms",
                  }),
                  trailing: (0, l.jsx)(N.l, {
                    checked: es.chromeExtensionEnabled,
                    disabled: es.chromeExtensionToggleDisabled,
                    ariaLabel: eo.formatMessage({
                      id: "codexMobile.setupDialog.connected.chromeExtension.toggle",
                      defaultMessage: "Set up Chrome extension",
                    }),
                    onChange: es.onChromeExtensionEnabledChange,
                  }),
                })
              : null),
            (y[24] = es.chromeExtensionEnabled),
            (y[25] = es.chromeExtensionToggleDisabled),
            (y[26] = es.onChromeExtensionEnabledChange),
            (y[27] = es.showChromeExtensionSetup),
            (y[28] = eo),
            (y[29] = z),
            (y[30] = a))
          : (a = y[30]),
        y[31] !== eu || y[32] !== ed || y[33] !== i || y[34] !== n || y[35] !== a
          ? ((s = (0, l.jsxs)(eu, { className: ed, children: [i, n, a] })),
            (y[31] = eu),
            (y[32] = ed),
            (y[33] = i),
            (y[34] = n),
            (y[35] = a),
            (y[36] = s))
          : (s = y[36]))
      let ef = "page" === z && "w-[256px]"
      return (
        y[37] !== ef ? ((u = (0, v.A)("justify-center", ef)), (y[37] = ef), (y[38] = u)) : (u = y[38]),
        y[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, l.jsx)(M.A, { id: "codexMobile.setupDialog.connected.finish", defaultMessage: "Done" })),
            (y[39] = d))
          : (d = y[39]),
        y[40] !== S || y[41] !== u
          ? ((f = (0, l.jsx)("div", {
              className: "flex flex-wrap items-center justify-center gap-3",
              children: (0, l.jsx)(j.$, { size: "large", className: u, onClick: S, children: d }),
            })),
            (y[40] = S),
            (y[41] = u),
            (y[42] = f))
          : (f = y[42]),
        y[43] !== U || y[44] !== z
          ? ((p =
              "page" === z && null != U ? (0, l.jsx)(L.D5, { className: "w-[256px]", onManageConnections: U }) : null),
            (y[43] = U),
            (y[44] = z),
            (y[45] = p))
          : (p = y[45]),
        y[46] !== f || y[47] !== p
          ? ((h = (0, l.jsxs)("div", { className: "flex w-full flex-col items-center gap-3", children: [f, p] })),
            (y[46] = f),
            (y[47] = p),
            (y[48] = h))
          : (h = y[48]),
        y[49] !== t || y[50] !== h || y[51] !== s || y[52] !== z
          ? ((g = (0, l.jsx)(l.Fragment, {
              children: (0, l.jsxs)(_._, {
                variant: z,
                headerAdornment: t,
                heading: r,
                description: o,
                children: [s, h],
              }),
            })),
            (y[49] = t),
            (y[50] = h),
            (y[51] = s),
            (y[52] = z),
            (y[53] = g))
          : (g = y[53]),
        g
      )
    }
    function ei(e) {
      ;(0, S.PQ)({ event: e, href: k.DU, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
    }
    function en(e) {
      let t,
        r,
        o,
        i,
        n,
        a,
        s,
        u = (0, c.c)(22),
        { description: d, icon: f, title: p, trailing: h, variant: g } = e
      if ("page" === g) {
        let e
        return (
          u[0] !== d || u[1] !== f || u[2] !== p || u[3] !== h
            ? ((e = (0, l.jsx)(U.ic, { controlSizing: "content", description: d, icon: f, label: p, control: h })),
              (u[0] = d),
              (u[1] = f),
              (u[2] = p),
              (u[3] = h),
              (u[4] = e))
            : (e = u[4]),
          e
        )
      }
      return (
        u[5] !== f
          ? ((t = (0, l.jsx)("div", {
              className: "flex size-11 shrink-0 items-center justify-center text-default",
              children: f,
            })),
            (u[5] = f),
            (u[6] = t))
          : (t = u[6]),
        u[7] !== p
          ? ((r = (0, l.jsx)("div", { className: "text-sm text-default", children: p })), (u[7] = p), (u[8] = r))
          : (r = u[8]),
        u[9] !== d
          ? ((o = (0, l.jsx)("div", { className: "text-xs text-codex-description", children: d })),
            (u[9] = d),
            (u[10] = o))
          : (o = u[10]),
        u[11] !== r || u[12] !== o
          ? ((i = (0, l.jsxs)("div", { className: "min-w-0 flex-1", children: [r, o] })),
            (u[11] = r),
            (u[12] = o),
            (u[13] = i))
          : (i = u[13]),
        u[14] !== t || u[15] !== i
          ? ((n = (0, l.jsxs)("div", {
              className: "flex min-w-0 flex-1 items-center gap-3 text-start",
              children: [t, i],
            })),
            (u[14] = t),
            (u[15] = i),
            (u[16] = n))
          : (n = u[16]),
        u[17] !== h
          ? ((a = (0, l.jsx)("div", { className: "shrink-0 text-codex-description", children: h })),
            (u[17] = h),
            (u[18] = a))
          : (a = u[18]),
        u[19] !== n || u[20] !== a
          ? ((s = (0, l.jsxs)("div", {
              className: "flex items-center justify-between gap-4 px-[14px] py-2 text-start",
              children: [n, a],
            })),
            (u[19] = n),
            (u[20] = a),
            (u[21] = s))
          : (s = u[21]),
        s
      )
    }
    var ea = r("DEpn"),
      es = r("CVHj")
    function eu(e) {
      let t,
        r,
        o,
        i = (0, c.c)(16),
        { approvalDeviceMode: n, heading: a, hostId: s, onApprovalDeviceModeChange: u, variant: d } = e,
        f = void 0 === s ? ee.fI : s,
        { platform: p } = (0, I.V)()
      i[0] !== a || i[1] !== p
        ? ((t =
            a ??
            ("macOS" === p
              ? (0, l.jsx)(M.A, {
                  id: "codexMobile.setupDialog.waiting.heading.mac",
                  defaultMessage: "Approve on your device to control this Mac remotely",
                })
              : (0, l.jsx)(M.A, {
                  id: "codexMobile.setupDialog.waiting.heading.pc",
                  defaultMessage: "Approve on your device to control this computer remotely",
                }))),
          (i[0] = a),
          (i[1] = p),
          (i[2] = t))
        : (t = i[2])
      let h = t
      if ("page" === d) {
        let e, t, r
        return (
          i[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(M.A, {
                id: "codexMobile.setupPage.waiting.phoneDeepLink.caption",
                defaultMessage: "Scan to continue setup in ChatGPT",
              })),
              (i[3] = e))
            : (e = i[3]),
          i[4] !== f
            ? ((t = (0, l.jsx)("div", {
                className: "flex w-full max-w-[460px] flex-col items-center gap-6",
                children: (0, l.jsx)(es.K, { hostId: f, showDeviceTypeSelector: !1 }),
              })),
              (i[4] = f),
              (i[5] = t))
            : (t = i[5]),
          i[6] !== h || i[7] !== t
            ? ((r = (0, l.jsx)(_._, { variant: "page", heading: h, description: e, children: t })),
              (i[6] = h),
              (i[7] = t),
              (i[8] = r))
            : (r = i[8]),
          r
        )
      }
      return (
        i[9] !== n || i[10] !== f || i[11] !== u
          ? ((r = (0, l.jsx)("div", {
              className: "flex w-full justify-center",
              children: (0, l.jsx)(es.K, { deviceType: n, hostId: f, onDeviceTypeChange: u, size: "compact" }),
            })),
            (i[9] = n),
            (i[10] = f),
            (i[11] = u),
            (i[12] = r))
          : (r = i[12]),
        i[13] !== h || i[14] !== r
          ? ((o = (0, l.jsx)(_._, { variant: "dialog", heading: h, children: r })),
            (i[13] = h),
            (i[14] = r),
            (i[15] = o))
          : (o = i[15]),
        o
      )
    }
    function ed(e) {
      let t,
        r,
        y,
        x,
        m = (0, c.c)(31),
        {
          hostId: C,
          onAllowHost: b,
          onContinueOnChatGPT: w,
          onFinishSetup: v,
          onManageConnections: A,
          onSkip: M,
          onStartSetup: k,
          setupInProgress: j,
          showAllowHostError: S,
          showStartSetupError: E,
          step: N,
          variant: I,
          waitingHeading: P,
        } = e,
        U = void 0 !== S && S,
        [T, _] = (0, o.useState)("phone")
      m[0] !== T ||
      m[1] !== C ||
      m[2] !== b ||
      m[3] !== w ||
      m[4] !== v ||
      m[5] !== A ||
      m[6] !== M ||
      m[7] !== k ||
      m[8] !== j ||
      m[9] !== U ||
      m[10] !== E ||
      m[11] !== N ||
      m[12] !== I ||
      m[13] !== P
        ? ((t = (0, l.jsx)(ep, {
            approvalDeviceMode: T,
            hostId: C,
            onAllowHost: b,
            onApprovalDeviceModeChange: _,
            onContinueOnChatGPT: w,
            onFinishSetup: v,
            onManageConnections: A,
            onSkip: M,
            onStartSetup: k,
            setupInProgress: j,
            showAllowHostError: U,
            showStartSetupError: E,
            step: N,
            variant: I,
            waitingHeading: P,
          })),
          (m[0] = T),
          (m[1] = C),
          (m[2] = b),
          (m[3] = w),
          (m[4] = v),
          (m[5] = A),
          (m[6] = M),
          (m[7] = k),
          (m[8] = j),
          (m[9] = U),
          (m[10] = E),
          (m[11] = N),
          (m[12] = I),
          (m[13] = P),
          (m[14] = t))
        : (t = m[14])
      let D = t
      if ("dialog" === I) {
        let e, t, r
        return (
          m[15] !== T || m[16] !== N
            ? ((e = (function (e, t) {
                switch (e) {
                  case "allow-host":
                    return i
                  case "connected":
                    return n
                  case "initial":
                    return a
                  case "mfa-required":
                    return s
                  case "waiting":
                    return "phone" === t ? d : u
                }
              })(N, T)),
              (m[15] = T),
              (m[16] = N),
              (m[17] = e))
            : (e = m[17]),
          m[18] !== e ? ((t = (0, l.jsx)(L.tj, { artworkSrc: e })), (m[18] = e), (m[19] = t)) : (t = m[19]),
          m[20] !== D || m[21] !== t
            ? ((r = (0, l.jsxs)("div", {
                className: "pointer-events-auto flex w-full flex-col overflow-hidden",
                children: [t, D],
              })),
              (m[20] = D),
              (m[21] = t),
              (m[22] = r))
            : (r = m[22]),
          r
        )
      }
      return (
        m[23] !== N
          ? ((r = (function (e) {
              switch (e) {
                case "allow-host":
                  return "bottom-right"
                case "mfa-required":
                  return "right"
                case "connected":
                case "initial":
                case "waiting":
                  return "center"
              }
            })(N)),
            (m[23] = N),
            (m[24] = r))
          : (r = m[24]),
        m[25] !== N
          ? ((y = (function (e) {
              switch (e) {
                case "allow-host":
                  return f
                case "connected":
                case "initial":
                  return g
                case "mfa-required":
                  return p
                case "waiting":
                  return h
              }
            })(N)),
            (m[25] = N),
            (m[26] = y))
          : (y = m[26]),
        m[27] !== D || m[28] !== r || m[29] !== y
          ? ((x = (0, l.jsx)(L.xc, { artworkAlignment: r, artworkSrc: y, children: D })),
            (m[27] = D),
            (m[28] = r),
            (m[29] = y),
            (m[30] = x))
          : (x = m[30]),
        x
      )
    }
    function ef(e) {
      let t,
        r = (0, c.c)(2),
        { onManageConnections: o } = e
      return (
        r[0] !== o
          ? ((t = (0, l.jsx)(L.xc, { children: (0, l.jsx)(ea.fn, { onManageConnections: o }) })),
            (r[0] = o),
            (r[1] = t))
          : (t = r[1]),
        t
      )
    }
    function ep(e) {
      let t = (0, c.c)(24),
        {
          approvalDeviceMode: r,
          hostId: o,
          onAllowHost: i,
          onApprovalDeviceModeChange: n,
          onContinueOnChatGPT: a,
          onFinishSetup: s,
          onManageConnections: u,
          onSkip: d,
          onStartSetup: f,
          setupInProgress: p,
          showAllowHostError: h,
          showStartSetupError: g,
          step: y,
          variant: x,
          waitingHeading: m,
        } = e
      switch (y) {
        case "allow-host": {
          let e
          return (
            t[0] !== i || t[1] !== p || t[2] !== h || t[3] !== x
              ? ((e = (0, l.jsx)(ea.Ri, { onAllowHost: i, setupInProgress: p, showAllowHostError: h, variant: x })),
                (t[0] = i),
                (t[1] = p),
                (t[2] = h),
                (t[3] = x),
                (t[4] = e))
              : (e = t[4]),
            e
          )
        }
        case "connected": {
          let e
          return (
            t[5] !== s || t[6] !== u || t[7] !== x
              ? ((e = (0, l.jsx)(eo, { onFinishSetup: s, onManageConnections: u, variant: x })),
                (t[5] = s),
                (t[6] = u),
                (t[7] = x),
                (t[8] = e))
              : (e = t[8]),
            e
          )
        }
        case "initial": {
          let e
          return (
            t[9] !== d || t[10] !== f || t[11] !== p || t[12] !== g || t[13] !== x
              ? ((e = (0, l.jsx)(ea.QB, {
                  onSkip: d,
                  onStartSetup: f,
                  showStartSetupError: g,
                  setupInProgress: p,
                  variant: x,
                })),
                (t[9] = d),
                (t[10] = f),
                (t[11] = p),
                (t[12] = g),
                (t[13] = x),
                (t[14] = e))
              : (e = t[14]),
            e
          )
        }
        case "mfa-required": {
          let e
          return (
            t[15] !== a || t[16] !== x
              ? ((e = (0, l.jsx)(ea.D9, { onContinueOnChatGPT: a, variant: x })), (t[15] = a), (t[16] = x), (t[17] = e))
              : (e = t[17]),
            e
          )
        }
        case "waiting": {
          let e
          return (
            t[18] !== r || t[19] !== o || t[20] !== n || t[21] !== x || t[22] !== m
              ? ((e = (0, l.jsx)(eu, {
                  approvalDeviceMode: r,
                  heading: m,
                  hostId: o,
                  onApprovalDeviceModeChange: n,
                  variant: x,
                })),
                (t[18] = r),
                (t[19] = o),
                (t[20] = n),
                (t[21] = x),
                (t[22] = m),
                (t[23] = e))
              : (e = t[23]),
            e
          )
        }
      }
    }
  },
  CVHj(e, t, r) {
    r.d(t, { K: () => eo })
    var l = r("alUj"),
      c = r("niyd"),
      o = r("JyQW"),
      i = r("DXes"),
      n = r("on57"),
      a = r("fo2r"),
      s = r("AApV"),
      u = r("VsZQ"),
      d = r("Uokk"),
      f = r("ygO2"),
      p = r("uuN8"),
      h = r("fUne"),
      g = r("HOLv"),
      y = r("EShr"),
      x = r("RNul"),
      m = r("WZRF"),
      C = r("kfGJ"),
      b = r("hZax"),
      w = r("sMz9"),
      v = r("mUEW"),
      A = r("rFhZ")
    let M = {
      androidDots: new URL(r("UHU9"), r.b).href,
      corners: new URL(r("RomW"), r.b).href,
      iosDots: new URL(r("WENx"), r.b).href,
    }
    var k = r("T1PX")
    function j(e, t) {
      var r
      let l,
        c =
          ((r = t),
          ((l = T("radialGradient")).id = r),
          l.setAttribute("gradientUnits", "userSpaceOnUse"),
          l.setAttribute("cx", String(-72)),
          l.setAttribute("cy", String(-72)),
          l.setAttribute("r", String(72)),
          l.append(S("0", "1"), S("0.58", "0.61"), S("0.99", "0.23"), S("1", "0")),
          l),
        o = N(e)
      return (o.setAttribute("fill", `url(#${c.id})`), o.setAttribute("opacity", "0"), { gradient: c, maskRect: o })
    }
    function S(e, t) {
      let r = T("stop")
      return (r.setAttribute("offset", e), r.setAttribute("stop-color", "white"), r.setAttribute("stop-opacity", t), r)
    }
    function E(e, t) {
      let r = T("mask"),
        l = e.viewBox.baseVal
      return (
        (r.id = t),
        r.setAttribute("maskUnits", "userSpaceOnUse"),
        r.setAttribute("x", String(l.x)),
        r.setAttribute("y", String(l.y)),
        r.setAttribute("width", String(l.width)),
        r.setAttribute("height", String(l.height)),
        r
      )
    }
    function N(e) {
      let t = T("rect"),
        r = e.viewBox.baseVal
      return (
        t.setAttribute("x", String(r.x)),
        t.setAttribute("y", String(r.y)),
        t.setAttribute("width", String(r.width)),
        t.setAttribute("height", String(r.height)),
        t
      )
    }
    function I(e, t, r, l, c) {
      let o = T("use")
      return (
        o.setAttribute("href", `#${e}`),
        o.setAttribute("fill", t),
        o.setAttribute("opacity", r),
        o.setAttribute("pointer-events", "none"),
        null != l && o.setAttribute("mask", `url(#${l})`),
        null != c && (o.setAttribute("stroke", t), o.setAttribute("stroke-width", String(c))),
        o
      )
    }
    function P(e, t, r) {
      ;(e.gradient.setAttribute("cx", String(t.x)),
        e.gradient.setAttribute("cy", String(t.y)),
        e.maskRect.setAttribute("opacity", String(r)))
    }
    function U(e, t) {
      ;((e.current = null),
        (e.lastSampledAt = 0),
        (e.trail.length = 0),
        null != t && t.brushOverlay.setAttribute("opacity", "0"))
    }
    function T(e) {
      return document.createElementNS("http://www.w3.org/2000/svg", e)
    }
    function _(e) {
      let t,
        r,
        o,
        i,
        n,
        a = (0, c.c)(13),
        { onArtworkReady: u, ref: d, svgMarkup: f } = e
      a[0] !== u || a[1] !== f
        ? ((t = { onArtworkReady: u, svgMarkup: f }), (a[0] = u), (a[1] = f), (a[2] = t))
        : (t = a[2])
      let {
        clearPaint: p,
        paintDots: h,
        rootRef: g,
        triggerRipple: y,
      } = (function (e) {
        let t,
          r,
          l,
          o,
          i,
          n,
          a,
          u,
          d,
          f,
          p,
          h,
          g = (0, c.c)(23),
          { onArtworkReady: y, svgMarkup: x } = e,
          m = (0, k.I)(),
          C = (0, s.useId)()
        g[0] !== C ? ((t = C.replaceAll(":", "")), (g[0] = C), (g[1] = t)) : (t = g[1])
        let b = t,
          w = (0, s.useRef)(null),
          v = (0, s.useRef)(null),
          A = (0, s.useRef)(null)
        g[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = { current: null, lastSampledAt: 0, trail: [] }), (g[2] = r))
          : (r = g[2])
        let M = (0, s.useRef)(r),
          _ = (0, s.useRef)(null),
          L = (0, s.useRef)(null),
          D = (0, s.useRef)(null)
        g[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = function e(t) {
              let r = A.current,
                l = v.current,
                c = _.current
              if (((_.current = null), null != r && null != l && null != c)) {
                let e = l.createSVGPoint()
                ;((e.x = c.x), (e.y = c.y))
                let o = l.getScreenCTM()
                if (null != o) {
                  let l = e.matrixTransform(o.inverse()),
                    c = M.current
                  ;(null != c.current && t - c.lastSampledAt >= 55
                    ? (c.trail.unshift({ sampledAt: t, x: c.current.x, y: c.current.y }),
                      c.trail.length > 8 && c.trail.pop(),
                      (c.lastSampledAt = t))
                    : null == c.current && (c.lastSampledAt = t),
                    (c.current = l),
                    P(r.brushSpot, l, 1),
                    r.brushOverlay.setAttribute("opacity", "1"))
                }
              }
              if (null != r) {
                let e = M.current.trail
                for (; e.length > 0 && t - e[e.length - 1].sampledAt >= 720;) e.pop()
                for (let [l, c] of r.trailSpots.entries()) {
                  let r = e[l]
                  if (null == r) {
                    c.maskRect.setAttribute("opacity", "0")
                    continue
                  }
                  P(c, r, (1 - (t - r.sampledAt) / 720) * (1 - l / 8) * 0.75)
                }
              }
              let o = D.current
              if (null != r && null != o) {
                let e = Math.min(1, (t - o.startedAt) / 760),
                  l = o.maxRadius * e,
                  c = Math.max(0, l - 42),
                  i = Math.min(o.maxRadius, l + 42),
                  [n, a, s] = r.rippleStops
                ;(n.setAttribute("offset", String(c / o.maxRadius)),
                  a.setAttribute("offset", String(l / o.maxRadius)),
                  s.setAttribute("offset", String(i / o.maxRadius)),
                  r.rippleOverlay.setAttribute("opacity", String(1 - 0.18 * e)),
                  e >= 1 && ((D.current = null), r.rippleOverlay.setAttribute("opacity", "0")))
              }
              L.current =
                null != D.current || null != _.current || (null != r && M.current.trail.length > 0)
                  ? requestAnimationFrame(e)
                  : null
            }),
            (g[3] = l))
          : (l = g[3])
        let z = l
        g[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = () => {
              null == L.current && (L.current = requestAnimationFrame(z))
            }),
            (g[4] = o))
          : (o = g[4])
        let R = o
        ;(g[5] !== m
          ? ((i = () => {
              m &&
                ((D.current = null),
                (_.current = null),
                U(M.current, A.current),
                A.current?.rippleOverlay.setAttribute("opacity", "0"),
                null != L.current && (cancelAnimationFrame(L.current), (L.current = null)))
            }),
            (n = [m]),
            (g[5] = m),
            (g[6] = i),
            (g[7] = n))
          : ((i = g[6]), (n = g[7])),
          (0, s.useEffect)(i, n),
          g[8] !== y || g[9] !== b
            ? ((a = () => {
                let e = w.current?.querySelector("svg")
                if (null == e) return
                let t = M.current,
                  r = (function (e, t) {
                    var r, l, c, o
                    let i,
                      n,
                      a,
                      s,
                      u,
                      d = T("g"),
                      f = `interactive-dots-${t}`
                    d.id = f
                    let p = Array.from(e.querySelectorAll(":scope > path")).map((e) => {
                        let t = e.getAttribute("fill")
                        return (e.removeAttribute("fill"), d.appendChild(e), { fill: t, path: e })
                      }),
                      h = T("defs"),
                      g = j(e, `interactive-brush-${t}`),
                      y = Array.from({ length: 8 }, (r, l) => j(e, `interactive-brush-trail-${l}-${t}`)),
                      x = E(e, `interactive-brush-${t}-mask`)
                    x.append(g.maskRect, ...y.map(({ maskRect: e }) => e))
                    let { gradient: m, stops: C } =
                        ((r = e),
                        (l = `interactive-ripple-${t}`),
                        (i = T("radialGradient")),
                        (n = r.viewBox.baseVal),
                        (a = [S("0", "0"), S("0", "1"), S("0", "0")]),
                        (i.id = l),
                        i.setAttribute("gradientUnits", "userSpaceOnUse"),
                        i.setAttribute("cx", String(n.x + n.width / 2)),
                        i.setAttribute("cy", String(n.y + n.height / 2)),
                        i.setAttribute("r", String(Math.hypot(n.width / 2, n.height / 2))),
                        i.append(...a),
                        { gradient: i, stops: a }),
                      b =
                        ((c = e),
                        (o = m),
                        (s = E(c, `${o.id}-mask`)),
                        (u = N(c)).setAttribute("fill", `url(#${o.id})`),
                        s.appendChild(u),
                        s)
                    ;(h.append(d, g.gradient, ...y.map(({ gradient: e }) => e), x, m, b), e.prepend(h))
                    let w = I(f, "currentColor", "1"),
                      v = I(f, "var(--color-chart-blue)", "0", x.id, 1),
                      A = I(f, "var(--color-chart-blue)", "0", b.id, 1.4)
                    return (
                      e.append(w, v, A),
                      {
                        baseOverlay: w,
                        brushOverlay: v,
                        brushSpot: g,
                        defs: h,
                        originalPathFills: p,
                        rippleOverlay: A,
                        rippleStops: C,
                        trailSpots: y,
                      }
                    )
                  })(e, b)
                return (
                  (v.current = e),
                  (A.current = r),
                  (_.current = null),
                  U(t, r),
                  y?.(),
                  () => {
                    ;((v.current = null),
                      (A.current = null),
                      (D.current = null),
                      (_.current = null),
                      U(t, null),
                      null != L.current && (cancelAnimationFrame(L.current), (L.current = null)),
                      (function (e, t) {
                        if (t.defs.parentNode === e) {
                          for (let { fill: r, path: l } of t.originalPathFills)
                            (null == r ? l.removeAttribute("fill") : l.setAttribute("fill", r),
                              e.insertBefore(l, t.baseOverlay))
                          ;(t.baseOverlay.remove(), t.brushOverlay.remove(), t.rippleOverlay.remove(), t.defs.remove())
                        }
                      })(e, r))
                  }
                )
              }),
              (g[8] = y),
              (g[9] = b),
              (g[10] = a))
            : (a = g[10]),
          g[11] !== y || g[12] !== b || g[13] !== x
            ? ((u = [y, b, x]), (g[11] = y), (g[12] = b), (g[13] = x), (g[14] = u))
            : (u = g[14]),
          (0, s.useEffect)(a, u),
          g[15] !== m
            ? ((d = () => {
                if (m) return
                let e = v.current
                if (null == e) return
                let t = e.viewBox.baseVal
                ;((D.current = { maxRadius: Math.hypot(t.width / 2, t.height / 2), startedAt: performance.now() }), R())
              }),
              (g[15] = m),
              (g[16] = d))
            : (d = g[16]))
        let B = d
        g[17] !== m
          ? ((f = function (e) {
              m || ((_.current = { x: e.clientX, y: e.clientY }), R())
            }),
            (g[17] = m),
            (g[18] = f))
          : (f = g[18])
        let O = f
        g[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = function () {
              ;((_.current = null), U(M.current, A.current))
            }),
            (g[19] = p))
          : (p = g[19])
        let F = p
        return (
          g[20] !== O || g[21] !== B
            ? ((h = { clearPaint: F, paintDots: O, rootRef: w, triggerRipple: B }),
              (g[20] = O),
              (g[21] = B),
              (g[22] = h))
            : (h = g[22]),
          h
        )
      })(t)
      return (
        a[3] !== y
          ? ((r = () => ({ triggerRipple: y })), (o = [y]), (a[3] = y), (a[4] = r), (a[5] = o))
          : ((r = a[4]), (o = a[5])),
        (0, s.useImperativeHandle)(d, r, o),
        a[6] !== f ? ((i = { __html: f }), (a[6] = f), (a[7] = i)) : (i = a[7]),
        a[8] !== p || a[9] !== h || a[10] !== g || a[11] !== i
          ? ((n = (0, l.jsx)("div", {
              ref: g,
              "aria-hidden": "true",
              className:
                "absolute inset-0 h-full w-full text-default [&_svg]:block [&_svg]:size-full [&_svg>path]:fill-current",
              onPointerLeave: p,
              onPointerMove: h,
              dangerouslySetInnerHTML: i,
            })),
            (a[8] = p),
            (a[9] = h),
            (a[10] = g),
            (a[11] = i),
            (a[12] = n))
          : (n = a[12]),
        n
      )
    }
    var L = r.p + "assets/codex-home-hero-dark-still.f796a6dd82.png",
      D = r.p + "assets/codex-home-hero-dark.fb0c50c87c.mp4",
      z = r.p + "assets/codex-home-hero-light-still.1af17254e3.png",
      R = r.p + "assets/codex-home-hero-light.b51a66c1b5.mp4",
      B = r("ISAq"),
      O = r("a6Zv")
    let F = { dark: { stillSrc: L, videoSrc: D }, light: { stillSrc: z, videoSrc: R } },
      H = `url(${(0, B.YT)('<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path fill-rule="evenodd" clip-rule="evenodd" d="M5.80156 -4.86374e-05C6.69258 0.000117442 7.50897 0.323687 8.13906 0.857764C8.34796 0.820083 8.56404 0.799179 8.78359 0.79917C10.781 0.799774 12.4005 2.41954 12.4008 4.41714C12.4007 4.6366 12.3791 4.85173 12.3414 5.06011C12.8758 5.69048 13.1999 6.50778 13.2 7.39917C13.1997 8.96866 12.1997 10.3027 10.8039 10.8039C10.3028 12.1998 8.96867 13.1997 7.39922 13.2C6.50789 13.1999 5.69129 12.8758 5.06094 12.3414C4.8524 12.3791 4.63674 12.4007 4.41719 12.4007C2.41956 12.4005 0.80032 10.7805 0.8 8.78276C0.800026 8.56309 0.820863 8.34776 0.858594 8.13901C0.361897 7.55298 0.0471584 6.80587 0.00546875 5.98745L0 5.80073C0.000176183 4.23141 0.999616 2.89589 2.39531 2.39448C2.89683 0.998761 4.23227 -3.48408e-05 5.80156 -4.86374e-05Z" fill="white"/>\n</svg>\n')})`,
      V = {
        maskImage: H,
        maskMode: "alpha",
        maskPosition: "calc(50% + 1px) calc(50% + 1px)",
        maskRepeat: "no-repeat",
        maskSize: "90% 90%",
        WebkitMaskImage: H,
        WebkitMaskPosition: "calc(50% + 1px) calc(50% + 1px)",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskSize: "90% 90%",
      }
    function $(e) {
      let t,
        r,
        o,
        i,
        a,
        u,
        d,
        f,
        p = (0, c.c)(35),
        { ariaLabel: h, className: g, onClick: y } = e,
        x = (0, k.I)(),
        m = (0, s.useRef)(null),
        C = !0 === (0, O.Y)(),
        [b, w] = (0, s.useState)(null),
        v = C ? "dark" : "light",
        { stillSrc: A, videoSrc: M } = F[v]
      p[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            let e = m.current
            null != e && (e.pause(), (e.currentTime = 0))
          }),
          (p[0] = t))
        : (t = p[0])
      let j = t
      p[1] !== x || p[2] !== v || p[3] !== b
        ? ((r = () => {
            if (x || b === v) return
            let e = m.current
            if (null == e || !e.paused) return
            e.currentTime = 0
            let t = e.play()
            t?.catch(q)
          }),
          (p[1] = x),
          (p[2] = v),
          (p[3] = b),
          (p[4] = r))
        : (r = p[4])
      let S = r
      p[5] !== g ? ((o = (0, n.A)("size-full shrink-0 object-contain", g)), (p[5] = g), (p[6] = o)) : (o = p[6])
      let E = o
      if (x || b === v) {
        let e, t, r
        return (
          p[7] !== g ? ((e = (0, n.A)("cursor-interaction overflow-hidden", g)), (p[7] = g), (p[8] = e)) : (e = p[8]),
          p[9] !== E || p[10] !== A
            ? ((t = (0, l.jsx)("img", { alt: "", "aria-hidden": "true", className: E, src: A })),
              (p[9] = E),
              (p[10] = A),
              (p[11] = t))
            : (t = p[11]),
          p[12] !== h || p[13] !== y || p[14] !== e || p[15] !== t
            ? ((r = (0, l.jsx)("button", {
                type: "button",
                "aria-label": h,
                className: e,
                style: V,
                onClick: y,
                children: t,
              })),
              (p[12] = h),
              (p[13] = y),
              (p[14] = e),
              (p[15] = t),
              (p[16] = r))
            : (r = p[16]),
          r
        )
      }
      return (
        p[17] !== g ? ((i = (0, n.A)("cursor-interaction overflow-hidden", g)), (p[17] = g), (p[18] = i)) : (i = p[18]),
        p[19] !== S
          ? ((a = (e) => {
              "mouse" === e.pointerType && S()
            }),
            (p[19] = S),
            (p[20] = a))
          : (a = p[20]),
        p[21] !== v
          ? ((u = () => {
              w(v)
            }),
            (p[21] = v),
            (p[22] = u))
          : (u = p[22]),
        p[23] !== E || p[24] !== A || p[25] !== a || p[26] !== u || p[27] !== v || p[28] !== M
          ? ((d = (0, l.jsx)(
              "video",
              {
                ref: m,
                "aria-hidden": "true",
                className: E,
                muted: !0,
                playsInline: !0,
                poster: A,
                preload: "auto",
                src: M,
                onPointerEnter: a,
                onEnded: j,
                onError: u,
              },
              v,
            )),
            (p[23] = E),
            (p[24] = A),
            (p[25] = a),
            (p[26] = u),
            (p[27] = v),
            (p[28] = M),
            (p[29] = d))
          : (d = p[29]),
        p[30] !== h || p[31] !== y || p[32] !== i || p[33] !== d
          ? ((f = (0, l.jsx)("button", {
              type: "button",
              "aria-label": h,
              className: i,
              style: V,
              onClick: y,
              children: d,
            })),
            (p[30] = h),
            (p[31] = y),
            (p[32] = i),
            (p[33] = d),
            (p[34] = f))
          : (f = p[34]),
        f
      )
    }
    function q() {}
    let J = new Map()
    function W(e) {
      let t,
        r,
        l,
        o = (0, c.c)(5)
      o[0] !== e ? ((t = { markup: "", src: e }), (o[0] = e), (o[1] = t)) : (t = o[1])
      let [i, n] = (0, s.useState)(t)
      return (
        o[2] !== e
          ? ((r = () => {
              let t = !0
              return (
                (function (e) {
                  let t = J.get(e)
                  if (null != t) return t
                  let r = fetch(e).then((e) => {
                    if (!e.ok) throw Error("Failed to load QR dots artwork.")
                    return e.text()
                  })
                  return (J.set(e, r), r)
                })(e)
                  .then((r) => {
                    t && n({ markup: r, src: e })
                  })
                  .catch(() => {
                    J.delete(e)
                  }),
                () => {
                  t = !1
                }
              )
            }),
            (l = [e]),
            (o[2] = e),
            (o[3] = r),
            (o[4] = l))
          : ((r = o[3]), (l = o[4])),
        (0, s.useEffect)(r, l),
        i.src === e ? i.markup : ""
      )
    }
    function K(e) {
      var t, r, o, i
      let n,
        a,
        s,
        u,
        d,
        f = (0, c.c)(16),
        { ariaLabel: p, centerLogoAriaLabel: h, fullscreen: g, pairingCode: y, platform: x, size: m } = e,
        C = void 0 !== g && g,
        b = void 0 === m ? "default" : m
      if (null == y) {
        let e
        return (
          f[0] !== p || f[1] !== h || f[2] !== x || f[3] !== b
            ? ((e =
                "android" === x
                  ? (0, l.jsx)(Z, { ariaLabel: p, size: b })
                  : (0, l.jsx)(Y, { ariaLabel: p, centerLogoAriaLabel: h, size: b })),
              (f[0] = p),
              (f[1] = h),
              (f[2] = x),
              (f[3] = b),
              (f[4] = e))
            : (e = f[4]),
          e
        )
      }
      f[5] !== C || f[6] !== y
        ? ((t = y),
          (r = C),
          (n = new URL("https://chatgpt.com/codex/pair")).searchParams.set("pairing_code", t),
          (s = 330 / ((a = (0, A.vt)(n.toString(), { errorCorrectionLevel: r ? "L" : "M" }).modules).size + 8)),
          (u = {
            cornersMarkup: ((o = a.size), et([X(0, 0, (i = s)), X(o - 7, 0, i), X(0, o - 7, i)].join(""))),
            dotsMarkup: (function (e, t, r) {
              let l = []
              for (let u = 0; u < e.size; u += 1)
                for (let d = 0; d < e.size; d += 1) {
                  var c, o, i, n, a, s
                  ;((c = e),
                    (o = u),
                    (i = d),
                    1 !== c.data[o * c.size + i] ||
                      ((n = e.size), el((a = u), (s = d), 0, 0) || el(a, s, 0, n - 7) || el(a, s, n - 7, 0)) ||
                      (r &&
                        (function (e, t, r, l) {
                          var c
                          let o = (e - 1) / 2,
                            i = (((c = Math.ceil(70 / t)) % 2 == 0 ? c + 1 : c) - 1) / 2
                          return Math.abs(r - o) <= i && Math.abs(l - o) <= i
                        })(e.size, t, u, d)) ||
                      l.push(
                        (function (e, t, r) {
                          let l = 0.42 * t,
                            c = er(e, t),
                            o = er(r, t)
                          return `<path d="M ${ec(c)} ${ec(o - l)} A ${ec(l)} ${ec(l)} 0 1 1 ${ec(c)} ${ec(o + l)} A ${ec(l)} ${ec(l)} 0 1 1 ${ec(c)} ${ec(o - l)} Z" fill="currentColor"/>`
                        })(d, t, u),
                      ))
                }
              return et(l.join(""))
            })(a, s, !r),
          }),
          (f[5] = C),
          (f[6] = y),
          (f[7] = u))
        : (u = f[7])
      let w = u
      if (C) {
        let e
        return (
          f[8] !== p || f[9] !== w
            ? ((e = (0, l.jsx)(G, { ariaLabel: p, ...w })), (f[8] = p), (f[9] = w), (f[10] = e))
            : (e = f[10]),
          e
        )
      }
      return (
        f[11] !== p || f[12] !== h || f[13] !== w || f[14] !== b
          ? ((d = (0, l.jsx)(Q, { ariaLabel: p, centerLogoAriaLabel: h, size: b, ...w })),
            (f[11] = p),
            (f[12] = h),
            (f[13] = w),
            (f[14] = b),
            (f[15] = d))
          : (d = f[15]),
        d
      )
    }
    function G(e) {
      let t,
        r,
        o,
        i = (0, c.c)(8),
        { ariaLabel: n, cornersMarkup: a, dotsMarkup: s } = e
      return (
        i[0] !== a
          ? ((t = (0, l.jsx)("div", {
              "aria-hidden": "true",
              className: "absolute inset-0 [&>svg]:block [&>svg]:h-full [&>svg]:w-full",
              dangerouslySetInnerHTML: { __html: a },
            })),
            (i[0] = a),
            (i[1] = t))
          : (t = i[1]),
        i[2] !== s
          ? ((r = (0, l.jsx)("div", {
              "aria-hidden": "true",
              className: "absolute inset-0 [&>svg]:block [&>svg]:h-full [&>svg]:w-full",
              dangerouslySetInnerHTML: { __html: s },
            })),
            (i[2] = s),
            (i[3] = r))
          : (r = i[3]),
        i[4] !== n || i[5] !== t || i[6] !== r
          ? ((o = (0, l.jsxs)("div", {
              "aria-label": n,
              className:
                "relative size-[min(640px,calc(100vw-48px),calc(100dvh-96px))] overflow-hidden rounded-[48px] bg-surface-elevated-secondary text-default",
              role: "img",
              children: [t, r],
            })),
            (i[4] = n),
            (i[5] = t),
            (i[6] = r),
            (i[7] = o))
          : (o = i[7]),
        o
      )
    }
    function Z(e) {
      let t,
        r,
        o,
        i = (0, c.c)(6),
        { ariaLabel: a, size: s } = e,
        u = "compact" === s ? "size-[180px] rounded-[24px]" : "size-[270px] rounded-[32px]"
      return (
        i[0] !== u ? ((t = (0, n.A)("relative overflow-hidden bg-surface", u)), (i[0] = u), (i[1] = t)) : (t = i[1]),
        i[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)("div", {
              "aria-hidden": "true",
              className: "h-full w-full text-default [&>svg]:block [&>svg]:h-full [&>svg]:w-full",
              dangerouslySetInnerHTML: {
                __html:
                  '<?xml version="1.0" encoding="utf-8"?>\n<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1000" height="1000" viewBox="0 0 1000 1000" enable-background="new 0 0 1000 1000" xml:space="preserve"><g transform="translate(0,0) scale(1.0,1.0)"><svg width="1000" height="1000" viewBox="0 0 740 740" enable-background="new 0 0 1000 1000" xml:space="preserve"><rect x="0" y="0" width="740" height="740" fill="var(--color-surface)" opacity="1.0" /><circle cx="270.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="90.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="110.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="130.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="150.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="170.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="190.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="210.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="230.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="250.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="270.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="290.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="310.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="330.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="350.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="370.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="110.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="390.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="110.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="230.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="410.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="130.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="430.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="450.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="170.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="470.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="90.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="150.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="190.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="210.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="490.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="510.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="530.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="330.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="410.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="550.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="570.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="490.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="510.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="590.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="610.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="630.0" cy="610.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="270.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="310.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="450.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="650.0" cy="630.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="250.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="290.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="350.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="370.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="390.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="430.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="470.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="530.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="550.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="570.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><circle cx="590.0" cy="650.0" r="8.333333" fill="currentColor" opacity="1.0" /><path d="M80 80 H192.0 A28.0 28.0 0 0 1 220 108.0 V192.0 A28.0 28.0 0 0 1 192.0 220 H108.0 A28.0 28.0 0 0 1 80 192.0 V108.0 A28.0 28.0 0 0 1 108 80 Z M100.0 100.0 H180.0 A20.0 20.0 0 0 1 200.0 120.0 V180.0 A20.0 20.0 0 0 1 180.0 200.0 H120.0 A20.0 20.0 0 0 1 100.0 180.0 V120.0 A20.0 20.0 0 0 1 120.0 100.0 Z" fill-rule="evenodd" fill="currentColor" opacity="1.0" /><path d="M520 80 H632.0 A28.0 28.0 0 0 1 660 108.0 V192.0 A28.0 28.0 0 0 1 632.0 220 H548.0 A28.0 28.0 0 0 1 520 192.0 V108.0 A28.0 28.0 0 0 1 548 80 Z M540.0 100.0 H620.0 A20.0 20.0 0 0 1 640.0 120.0 V180.0 A20.0 20.0 0 0 1 620.0 200.0 H560.0 A20.0 20.0 0 0 1 540.0 180.0 V120.0 A20.0 20.0 0 0 1 560.0 100.0 Z" fill-rule="evenodd" fill="currentColor" opacity="1.0" /><rect x="120" y="120" rx="20.0" ry="20.0" width="60" height="60" fill="currentColor" opacity="1.0" /><rect x="560" y="120" rx="20.0" ry="20.0" width="60" height="60" fill="currentColor" opacity="1.0" /><path d="M80 520 H192.0 A28.0 28.0 0 0 1 220 548.0 V632.0 A28.0 28.0 0 0 1 192.0 660 H108.0 A28.0 28.0 0 0 1 80 632.0 V548.0 A28.0 28.0 0 0 1 108 520 Z M100.0 540.0 H180.0 A20.0 20.0 0 0 1 200.0 560.0 V620.0 A20.0 20.0 0 0 1 180.0 640.0 H120.0 A20.0 20.0 0 0 1 100.0 620.0 V560.0 A20.0 20.0 0 0 1 120.0 540.0 Z" fill-rule="evenodd" fill="currentColor" opacity="1.0" /><rect x="120" y="560" rx="20.0" ry="20.0" width="60" height="60" fill="currentColor" opacity="1.0" /></svg></g></svg>',
              },
            })),
            (i[2] = r))
          : (r = i[2]),
        i[3] !== a || i[4] !== t
          ? ((o = (0, l.jsx)("div", { "aria-label": a, className: t, role: "img", children: r })),
            (i[3] = a),
            (i[4] = t),
            (i[5] = o))
          : (o = i[5]),
        o
      )
    }
    function Y(e) {
      let t,
        r = (0, c.c)(6),
        { ariaLabel: o, centerLogoAriaLabel: i, size: n } = e,
        a = W(M.corners),
        s = W(M.iosDots)
      return (
        r[0] !== o || r[1] !== i || r[2] !== a || r[3] !== s || r[4] !== n
          ? ((t = (0, l.jsx)(Q, { ariaLabel: o, centerLogoAriaLabel: i, cornersMarkup: a, dotsMarkup: s, size: n })),
            (r[0] = o),
            (r[1] = i),
            (r[2] = a),
            (r[3] = s),
            (r[4] = n),
            (r[5] = t))
          : (t = r[5]),
        t
      )
    }
    function Q(e) {
      let t,
        r,
        o,
        i,
        a,
        u,
        d,
        f = (0, c.c)(18),
        { ariaLabel: p, centerLogoAriaLabel: h, cornersMarkup: g, dotsMarkup: y, size: x } = e,
        m = (0, s.useRef)(null)
      f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            m.current?.triggerRipple()
          }),
          (f[0] = t))
        : (t = f[0])
      let C = t,
        b = "compact" === x ? "size-[180px] rounded-[24px]" : "size-[270px] rounded-[32px]"
      ;(f[1] !== b ? ((r = (0, n.A)("relative overflow-hidden bg-surface", b)), (f[1] = b), (f[2] = r)) : (r = f[2]),
        f[3] !== g
          ? ((o = (0, l.jsx)("div", {
              "aria-hidden": "true",
              className:
                "pointer-events-none absolute inset-0 z-10 h-full w-full text-default [&_path]:fill-current [&_svg]:block [&_svg]:size-full",
              dangerouslySetInnerHTML: { __html: g },
            })),
            (f[3] = g),
            (f[4] = o))
          : (o = f[4]),
        f[5] !== y
          ? ((i = (0, l.jsx)(_, { ref: m, onArtworkReady: C, svgMarkup: y })), (f[5] = y), (f[6] = i))
          : (i = f[6]))
      let w = "compact" === x ? "w-10" : "w-14"
      return (
        f[7] !== w ? ((a = (0, n.A)("pointer-events-auto aspect-square", w)), (f[7] = w), (f[8] = a)) : (a = f[8]),
        f[9] !== h || f[10] !== a
          ? ((u = (0, l.jsx)("div", {
              className: "pointer-events-none absolute inset-0 z-20 grid place-items-center",
              children: (0, l.jsx)($, { ariaLabel: h, className: a, onClick: C }),
            })),
            (f[9] = h),
            (f[10] = a),
            (f[11] = u))
          : (u = f[11]),
        f[12] !== p || f[13] !== r || f[14] !== o || f[15] !== i || f[16] !== u
          ? ((d = (0, l.jsxs)("div", { "aria-label": p, className: r, role: "img", children: [o, i, u] })),
            (f[12] = p),
            (f[13] = r),
            (f[14] = o),
            (f[15] = i),
            (f[16] = u),
            (f[17] = d))
          : (d = f[17]),
        d
      )
    }
    function X(e, t, r) {
      let l = (e + 4) * r,
        c = (t + 4) * r,
        o = 7 * r,
        i = 2 * r
      return `<path fill-rule="evenodd" clip-rule="evenodd" d="${ee(l, c, o, 1.6 * r)} ${ee(l + r, c + r, o - 2 * r, r)}" fill="currentColor"/><rect x="${ec(l + i)}" y="${ec(c + i)}" width="${ec(o - 2 * i)}" height="${ec(o - 2 * i)}" rx="${ec(r)}" fill="currentColor"/>`
    }
    function ee(e, t, r, l) {
      let c = e + r,
        o = t + r
      return `M ${ec(e + l)} ${ec(t)} H ${ec(c - l)} A ${ec(l)} ${ec(l)} 0 0 1 ${ec(c)} ${ec(t + l)} V ${ec(o - l)} A ${ec(l)} ${ec(l)} 0 0 1 ${ec(c - l)} ${ec(o)} H ${ec(e + l)} A ${ec(l)} ${ec(l)} 0 0 1 ${ec(e)} ${ec(o - l)} V ${ec(t + l)} A ${ec(l)} ${ec(l)} 0 0 1 ${ec(e + l)} ${ec(t)} Z`
    }
    function et(e) {
      return `<svg width="330" height="330" viewBox="0 0 330 330" fill="none" xmlns="http://www.w3.org/2000/svg">${e}</svg>`
    }
    function er(e, t) {
      return (e + 4) * t + t / 2
    }
    function el(e, t, r, l) {
      return e >= r && e < r + 7 && t >= l && t < l + 7
    }
    function ec(e) {
      return Number(e.toFixed(4))
    }
    function eo(e) {
      let t,
        r,
        x,
        A,
        M,
        k,
        j,
        S,
        E,
        N,
        I,
        P,
        U,
        T,
        _,
        L,
        D,
        z,
        R = (0, c.c)(82),
        { deviceType: B, hostId: O, onDeviceTypeChange: F, showDeviceTypeSelector: H, size: V } = e,
        $ = void 0 === O ? C.fI : O,
        q = void 0 === H || H,
        J = void 0 === V ? "default" : V,
        W = (0, u.A)(),
        G = (0, b.Zj)(v.Qg),
        Z = (0, b.Zj)(v.Km),
        [Y, Q] = (0, s.useState)("ios"),
        [X, ee] = (0, s.useState)(!1),
        [et, er] = (0, s.useState)("phone"),
        el = q ? (B ?? et) : "phone",
        [ec] = (0, s.useState)(ei)
      R[0] !== $ || R[1] !== ec ? ((t = { hostId: $, openId: ec }), (R[0] = $), (R[1] = ec), (R[2] = t)) : (t = R[2])
      let eo = (0, a._U)(v.Zm, t),
        ed = G && !Z,
        ef = ed && null == eo.error ? (eo.data ?? null) : null,
        ep = ef?.manualPairingCode ?? null,
        eh = ed && null == ef && (null == eo.error || eo.isFetching),
        ey = !G || ef?.pairingCode != null,
        em = "phone" === el && !G && !Z,
        eC = q && !Z,
        eb = ed && "computer" === el && !eh
      R[3] !== B || R[4] !== F
        ? ((r = (e) => {
            ;(null == B && er(e), F?.(e))
          }),
          (R[3] = B),
          (R[4] = F),
          (R[5] = r))
        : (r = R[5])
      let ew = r
      R[6] !== W
        ? ((x = W.formatMessage({
            id: "codexMobile.setupPage.waiting.pairing.refresh",
            defaultMessage: "Refresh pairing code",
          })),
          (R[6] = W),
          (R[7] = x))
        : (x = R[7])
      let ev = x
      R[8] !== W
        ? ((A = W.formatMessage({
            id: "codexMobile.setupPage.waiting.pairing.showQrCodeFullscreen",
            defaultMessage: "Show QR code fullscreen",
          })),
          (R[8] = W),
          (R[9] = A))
        : (A = R[9])
      let eA = A
      R[10] !== W
        ? ((M = W.formatMessage({
            id: "codexMobile.setupPage.waiting.phoneDeepLink.qrCode",
            defaultMessage: "QR code to continue setup in ChatGPT",
          })),
          (R[10] = W),
          (R[11] = M))
        : (M = R[11])
      let eM = M
      R[12] !== W
        ? ((k = W.formatMessage({
            id: "codexMobile.setupPage.waiting.phoneDeepLink.animateQrCode",
            defaultMessage: "Animate QR code",
          })),
          (R[12] = W),
          (R[13] = k))
        : (k = R[13])
      let ek = k
      R[14] !== W
        ? ((j = W.formatMessage({
            id: "codexMobile.setupPage.waiting.pairing.copy",
            defaultMessage: "Copy pairing code",
          })),
          (R[14] = W),
          (R[15] = j))
        : (j = R[15])
      let ej = j
      if (Z) {
        let e
        ;(R[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)("div", {
              className: "max-w-[280px] text-base leading-normal text-secondary",
              children: (0, l.jsx)(d.A, {
                id: "codexMobile.setupPage.waiting.upgradeMessage",
                defaultMessage: "Please upgrade to the latest version of the ChatGPT app to pair",
              }),
            })),
            (R[16] = e))
          : (e = R[16]),
          (S = e))
      } else if (eh) {
        let e, t
        ;(R[17] !== W
          ? ((e = W.formatMessage({
              id: "codexMobile.setupPage.waiting.pairing.loading",
              defaultMessage: "Loading pairing code",
            })),
            (R[17] = W),
            (R[18] = e))
          : (e = R[18]),
          R[19] !== e ? ((t = (0, l.jsx)(ea, { ariaLabel: e })), (R[19] = e), (R[20] = t)) : (t = R[20]),
          (S = t))
      } else if ("phone" === el && ey) {
        let e,
          t = ef?.pairingCode
        ;(R[21] !== ek || R[22] !== eM || R[23] !== Y || R[24] !== J || R[25] !== t
          ? ((e = (0, l.jsx)(K, { ariaLabel: eM, centerLogoAriaLabel: ek, pairingCode: t, platform: Y, size: J })),
            (R[21] = ek),
            (R[22] = eM),
            (R[23] = Y),
            (R[24] = J),
            (R[25] = t),
            (R[26] = e))
          : (e = R[26]),
          (S = e))
      } else if ("phone" === el) {
        let e
        ;(R[27] !== eo.error
          ? ((e = (0, l.jsx)(ex, { error: eo.error })), (R[27] = eo.error), (R[28] = e))
          : (e = R[28]),
          (S = e))
      } else if (G) {
        let e
        ;(R[29] !== ep || R[30] !== eo.error || R[31] !== J
          ? ((e = (0, l.jsx)(es, { error: eo.error, manualPairingCode: ep, size: J })),
            (R[29] = ep),
            (R[30] = eo.error),
            (R[31] = J),
            (R[32] = e))
          : (e = R[32]),
          (S = e))
      } else {
        let e
        ;(R[33] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, l.jsx)(eu, {})), (R[33] = e)) : (e = R[33]),
          (S = e))
      }
      let eS = "compact" === J && eC,
        eE = "compact" !== J
      ;(R[34] !== eS || R[35] !== eE
        ? ((E = (0, n.A)("flex w-full flex-col items-center gap-4", { "min-h-[300px]": eS, "mt-3": eE })),
          (R[34] = eS),
          (R[35] = eE),
          (R[36] = E))
        : (E = R[36]),
        R[37] !== W || R[38] !== ew || R[39] !== el || R[40] !== eC
          ? ((N = eC
              ? (0, l.jsx)("div", {
                  className: "w-full rounded-full bg-text/5 p-1",
                  children: (0, l.jsx)(y.T, {
                    buttonClassName: (0, n.A)(
                      "!rounded-full !border-transparent !bg-transparent !py-1",
                      "!text-secondary",
                      "[&[aria-pressed=true]]:!bg-surface-elevated-secondary",
                      "[&[aria-pressed=true]]:!text-default",
                    ),
                    ariaLabel: W.formatMessage({
                      id: "codexMobile.setupDialog.waiting.deviceType",
                      defaultMessage: "Device type",
                    }),
                    options: [
                      {
                        id: "phone",
                        label: (0, l.jsx)(d.A, {
                          id: "codexMobile.setupDialog.waiting.deviceType.phone",
                          defaultMessage: "Phone",
                        }),
                      },
                      {
                        id: "computer",
                        label: (0, l.jsx)(d.A, {
                          id: "codexMobile.setupDialog.waiting.deviceType.computer",
                          defaultMessage: "Computer",
                        }),
                      },
                    ],
                    selectedId: el,
                    onSelect: ew,
                    fullWidth: !0,
                  }),
                })
              : null),
            (R[37] = W),
            (R[38] = ew),
            (R[39] = el),
            (R[40] = eC),
            (R[41] = N))
          : (N = R[41]))
      let eN = "compact" === J ? "bg-transparent" : "bg-surface-secondary",
        eI = em ? null : "justify-center",
        eP =
          "computer" === el
            ? "compact" === J
              ? "min-h-[200px] gap-3 p-4"
              : "min-h-[300px] gap-5 p-7"
            : "compact" === J
              ? "min-h-[248px] gap-3 p-4"
              : "min-h-[360px] gap-5 p-7"
      return (
        R[42] !== eN || R[43] !== eI || R[44] !== eP
          ? ((I = (0, n.A)(
              "relative flex w-full flex-col items-center rounded-[24px] border border-border/70 text-center",
              eN,
              eI,
              eP,
            )),
            (R[42] = eN),
            (R[43] = eI),
            (R[44] = eP),
            (R[45] = I))
          : (I = R[45]),
        R[46] !== S || R[47] !== em
          ? ((P = em ? (0, l.jsx)("div", { className: "flex flex-1 items-center justify-center", children: S }) : S),
            (R[46] = S),
            (R[47] = em),
            (R[48] = P))
          : (P = R[48]),
        R[49] !== W || R[50] !== Y || R[51] !== em
          ? ((U = em
              ? (0, l.jsx)(en, {
                  ariaLabel: W.formatMessage({
                    id: "codexMobile.setupPage.ready.phoneDeepLink.deviceType",
                    defaultMessage: "Phone type",
                  }),
                  platform: Y,
                  onPlatformChange: Q,
                })
              : null),
            (R[49] = W),
            (R[50] = Y),
            (R[51] = em),
            (R[52] = U))
          : (U = R[52]),
        R[53] !== ey ||
        R[54] !== ej ||
        R[55] !== ep ||
        R[56] !== eo ||
        R[57] !== ev ||
        R[58] !== el ||
        R[59] !== ed ||
        R[60] !== eA
          ? ((T = ed
              ? (0, l.jsxs)("div", {
                  className: "absolute right-3 bottom-3 flex items-center gap-1",
                  children: [
                    "computer" === el && null != ep
                      ? (0, l.jsx)(p.i, {
                          buttonText: ej,
                          iconClassName: "icon-xs",
                          iconOnly: !0,
                          onCopy: (e) => {
                            ;(0, w.lW)(ep, e)
                          },
                        })
                      : null,
                    "phone" === el && ey
                      ? (0, l.jsx)(o.m, {
                          content: eA,
                          children: (0, l.jsx)(f.$, {
                            "aria-label": eA,
                            color: "ghost",
                            onClick: () => ee(!0),
                            size: "icon",
                            children: (0, l.jsx)(g.I, { "aria-hidden": !1, asset: i.E }),
                          }),
                        })
                      : null,
                    (0, l.jsx)(o.m, {
                      content: ev,
                      children: (0, l.jsx)(f.$, {
                        "aria-label": ev,
                        color: "ghost",
                        disabled: eo.isFetching,
                        onClick: () => {
                          eo.refetch()
                        },
                        size: "icon",
                        children: (0, l.jsx)(m.A, {
                          className: (0, n.A)("icon-xs", eo.isFetching ? "animate-spin" : null),
                        }),
                      }),
                    }),
                  ],
                })
              : null),
            (R[53] = ey),
            (R[54] = ej),
            (R[55] = ep),
            (R[56] = eo),
            (R[57] = ev),
            (R[58] = el),
            (R[59] = ed),
            (R[60] = eA),
            (R[61] = T))
          : (T = R[61]),
        R[62] !== I || R[63] !== P || R[64] !== U || R[65] !== T
          ? ((_ = (0, l.jsxs)("div", { className: I, children: [P, U, T] })),
            (R[62] = I),
            (R[63] = P),
            (R[64] = U),
            (R[65] = T),
            (R[66] = _))
          : (_ = R[66]),
        R[67] !== eb ? ((L = eb ? (0, l.jsx)(eg, {}) : null), (R[67] = eb), (R[68] = L)) : (L = R[68]),
        R[69] !== ek || R[70] !== W || R[71] !== X || R[72] !== ef || R[73] !== eM || R[74] !== Y
          ? ((D =
              ef?.pairingCode != null
                ? (0, l.jsxs)(h.lG, {
                    open: X,
                    onOpenChange: ee,
                    contentClassName:
                      "fixed inset-0 !left-0 !top-0 grid h-[100dvh] w-screen max-w-none !translate-x-0 !translate-y-0 place-items-center overflow-visible rounded-none bg-transparent p-0 shadow-none ring-0 backdrop-blur-none",
                    contentProps: {
                      "aria-describedby": void 0,
                      onClick: (e) => {
                        e.target === e.currentTarget && ee(!1)
                      },
                    },
                    dialogCloseClassName: "!top-4 !right-4 bg-black/20 text-white hover:bg-white/10",
                    dialogCloseLabel: W.formatMessage({
                      id: "codexMobile.setupPage.waiting.pairing.closeFullscreenQrCode",
                      defaultMessage: "Close fullscreen QR code",
                    }),
                    overlayClassName: "!bg-black/75 backdrop-blur-sm",
                    unstyledContent: !0,
                    viewportSized: !0,
                    children: [
                      (0, l.jsx)(h.L3, {
                        className: "sr-only",
                        children: (0, l.jsx)(d.A, {
                          id: "codexMobile.setupPage.waiting.pairing.fullscreenQrCodeTitle",
                          defaultMessage: "Pairing QR code",
                        }),
                      }),
                      (0, l.jsx)(K, {
                        ariaLabel: eM,
                        centerLogoAriaLabel: ek,
                        fullscreen: !0,
                        pairingCode: ef.pairingCode,
                        platform: Y,
                      }),
                    ],
                  })
                : null),
            (R[69] = ek),
            (R[70] = W),
            (R[71] = X),
            (R[72] = ef),
            (R[73] = eM),
            (R[74] = Y),
            (R[75] = D))
          : (D = R[75]),
        R[76] !== E || R[77] !== N || R[78] !== _ || R[79] !== L || R[80] !== D
          ? ((z = (0, l.jsxs)("div", { className: E, children: [N, _, L, D] })),
            (R[76] = E),
            (R[77] = N),
            (R[78] = _),
            (R[79] = L),
            (R[80] = D),
            (R[81] = z))
          : (z = R[81]),
        z
      )
    }
    function ei() {
      return crypto.randomUUID()
    }
    function en(e) {
      let t,
        r,
        o,
        i,
        a,
        s,
        u,
        f,
        p,
        h = (0, c.c)(22),
        { ariaLabel: g, onPlatformChange: y, platform: x } = e,
        m = "ios" === x,
        C = "ios" === x ? "text-default" : "text-tertiary"
      ;(h[0] !== C
        ? ((t = (0, n.A)(
            "cursor-interaction rounded px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring",
            C,
          )),
          (h[0] = C),
          (h[1] = t))
        : (t = h[1]),
        h[2] !== y ? ((r = () => y("ios")), (h[2] = y), (h[3] = r)) : (r = h[3]),
        h[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(d.A, {
              id: "codexMobile.setupPage.waiting.phoneDeepLink.deviceType.ios",
              defaultMessage: "iPhone",
            })),
            (h[4] = o))
          : (o = h[4]),
        h[5] !== m || h[6] !== t || h[7] !== r
          ? ((i = (0, l.jsx)("button", { "aria-pressed": m, className: t, onClick: r, type: "button", children: o })),
            (h[5] = m),
            (h[6] = t),
            (h[7] = r),
            (h[8] = i))
          : (i = h[8]))
      let b = "android" === x,
        w = "android" === x ? "text-default" : "text-tertiary"
      return (
        h[9] !== w
          ? ((a = (0, n.A)(
              "cursor-interaction rounded px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              w,
            )),
            (h[9] = w),
            (h[10] = a))
          : (a = h[10]),
        h[11] !== y ? ((s = () => y("android")), (h[11] = y), (h[12] = s)) : (s = h[12]),
        h[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, l.jsx)(d.A, {
              id: "codexMobile.setupPage.waiting.phoneDeepLink.deviceType.android",
              defaultMessage: "Android",
            })),
            (h[13] = u))
          : (u = h[13]),
        h[14] !== s || h[15] !== b || h[16] !== a
          ? ((f = (0, l.jsx)("button", { "aria-pressed": b, className: a, onClick: s, type: "button", children: u })),
            (h[14] = s),
            (h[15] = b),
            (h[16] = a),
            (h[17] = f))
          : (f = h[17]),
        h[18] !== g || h[19] !== f || h[20] !== i
          ? ((p = (0, l.jsxs)("div", {
              "aria-label": g,
              className: "flex items-center justify-center gap-2 text-base font-medium",
              role: "group",
              children: [i, f],
            })),
            (h[18] = g),
            (h[19] = f),
            (h[20] = i),
            (h[21] = p))
          : (p = h[21]),
        p
      )
    }
    function ea(e) {
      let t,
        r,
        o = (0, c.c)(3),
        { ariaLabel: i } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(x.y, { className: "size-7 text-secondary" })), (o[0] = t))
          : (t = o[0]),
        o[1] !== i
          ? ((r = (0, l.jsx)("div", {
              "aria-label": i,
              className: "grid place-items-center",
              role: "status",
              children: t,
            })),
            (o[1] = i),
            (o[2] = r))
          : (r = o[2]),
        r
      )
    }
    function es(e) {
      let t,
        r = (0, c.c)(4),
        { error: o, manualPairingCode: i, size: a } = e
      return (
        r[0] !== o || r[1] !== i || r[2] !== a
          ? ((t = (0, l.jsx)(l.Fragment, {
              children:
                null == i
                  ? (0, l.jsx)(ex, { error: o })
                  : (0, l.jsx)("div", {
                      className: (0, n.A)(
                        "cursor-text font-semibold tracking-[0.18em] text-default lining-nums tabular-nums select-text [font-feature-settings:'cv08'_on]",
                        "compact" === a ? "text-2xl" : "text-3xl",
                      ),
                      dir: "ltr",
                      children: i,
                    }),
            })),
            (r[0] = o),
            (r[1] = i),
            (r[2] = a),
            (r[3] = t))
          : (t = r[3]),
        t
      )
    }
    function eu() {
      let e,
        t,
        r,
        o = (0, c.c)(3)
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(eh, {
              index: 1,
              children: (0, l.jsx)(d.A, {
                id: "codexMobile.setupDialog.waiting.computer.step.openDesktopApp",
                defaultMessage: "Open the <strong>ChatGPT desktop app</strong> on the computer you want to authorize",
                values: { strong: ep },
              }),
            })),
            (o[0] = e))
          : (e = o[0]),
        o[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(eh, {
              index: 2,
              children: (0, l.jsx)(d.A, {
                id: "codexMobile.setupDialog.waiting.computer.step.settingsConnections",
                defaultMessage: "Go to <strong>Connections</strong> tab in settings",
                values: { strong: ef },
              }),
            })),
            (o[1] = t))
          : (t = o[1]),
        o[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsxs)("div", {
              className: "flex w-full flex-col gap-3",
              children: [
                e,
                t,
                (0, l.jsx)(eh, {
                  index: 3,
                  children: (0, l.jsx)(d.A, {
                    id: "codexMobile.setupDialog.waiting.computer.step.allow",
                    defaultMessage: "Click <strong>Set up</strong> in the <strong>Control other devices</strong> tab",
                    values: { strong: ed },
                  }),
                }),
              ],
            })),
            (o[2] = r))
          : (r = o[2]),
        r
      )
    }
    function ed(e) {
      return (0, l.jsx)("span", { className: "font-semibold text-default", children: e })
    }
    function ef(e) {
      return (0, l.jsx)("span", { className: "font-semibold text-default", children: e })
    }
    function ep(e) {
      return (0, l.jsx)("span", { className: "font-semibold text-default", children: e })
    }
    function eh(e) {
      let t,
        r,
        o,
        i = (0, c.c)(7),
        { children: n, index: a } = e
      return (
        i[0] !== a
          ? ((t = (0, l.jsx)("span", {
              className:
                "inline-flex size-6 shrink-0 translate-y-[1px] items-center justify-center rounded-full bg-text/70 text-base leading-normal tracking-normal text-inverse",
              children: a,
            })),
            (i[0] = a),
            (i[1] = t))
          : (t = i[1]),
        i[2] !== n
          ? ((r = (0, l.jsx)("div", {
              className: "text-start text-base leading-normal tracking-normal text-secondary",
              children: n,
            })),
            (i[2] = n),
            (i[3] = r))
          : (r = i[3]),
        i[4] !== t || i[5] !== r
          ? ((o = (0, l.jsxs)("div", { className: "flex items-baseline gap-4 px-[10px] py-2", children: [t, r] })),
            (i[4] = t),
            (i[5] = r),
            (i[6] = o))
          : (o = i[6]),
        o
      )
    }
    function eg() {
      let e,
        t = (0, c.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)("div", {
              className: "w-full px-2 text-center text-sm leading-normal text-secondary",
              children: (0, l.jsx)(d.A, {
                id: "codexMobile.setupPage.waiting.computerPairingCode.caption",
                defaultMessage:
                  "Click <strong>Add</strong> in the <strong>Settings > Connections > Control other devices</strong> tab on your other computer and enter this code",
                values: { strong: ey },
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function ey(e) {
      return (0, l.jsx)("strong", { className: "font-semibold text-default", children: e })
    }
    function ex(e) {
      let t,
        r = (0, c.c)(2),
        { error: o } = e
      return (
        r[0] !== o
          ? ((t = (0, l.jsx)("div", {
              className: "text-sm leading-normal text-secondary",
              role: "alert",
              children:
                null == o
                  ? (0, l.jsx)(d.A, {
                      id: "codexMobile.setupPage.waiting.pairing.unavailable",
                      defaultMessage: "Pairing code unavailable",
                    })
                  : (0, l.jsx)(d.A, {
                      id: "codexMobile.setupPage.waiting.pairing.unavailableWithError",
                      defaultMessage: "Pairing code unavailable: {error}",
                      values: { error: o.message },
                    }),
            })),
            (r[0] = o),
            (r[1] = t))
          : (t = r[1]),
        t
      )
    }
  },
  EShr(e, t, r) {
    var l = r("alUj"),
      c = r("niyd"),
      o = r("JyQW"),
      i = r("on57"),
      n = r("AApV"),
      a = r("ygO2")
    let s = {
      default: { track: "gap-0.5" },
      mode: { track: "isolate h-9 auto-cols-fr grid-flow-col gap-0 rounded-full select-none" },
      inset: {
        track: "gap-0.5 rounded-[10px] bg-(--segmented-control-background) p-0.5",
        defaultSize: "compact",
        radius: "large",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      field: {
        track: "gap-0 h-8 rounded-lg bg-secondary-soft dark:bg-text/5",
        fixedSize: "fieldSegment",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      form: {
        track:
          "gap-0 isolate rounded-full bg-background-segmented-form-track dark:inset-shadow-sm dark:inset-ring-1 dark:inset-ring-border-subtle",
        button: "relative min-w-0 flex-1 basis-0 focus-visible:z-20",
        defaultSize: "recoveryAction",
        radius: "full",
        selected: "segmentedFormSelected",
        unselected: "segmentedFormUnselected",
      },
      pricing: { track: "gap-0.5 rounded-[20px] bg-surface-secondary p-1", fixedSize: "dialog", radius: "extraLarge" },
      tabs: {
        track: "gap-1",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostTertiary",
        button: "h-8 px-3 text-[14px] leading-5 font-normal tracking-[-0.15px]",
      },
      filter: {
        track: "gap-0.5",
        fixedSize: "compact",
        radius: "full",
        selected: "secondary",
        unselected: "ghostTertiary",
      },
      viewer: {
        track: "gap-0.5 h-full p-0.5",
        button: "h-full px-2.5",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostActive",
      },
    }
    function u(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    r.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            r,
            d,
            f,
            p,
            h,
            g,
            y,
            x,
            m,
            C,
            b,
            w,
            v,
            A,
            M = (0, c.c)(72),
            {
              options: k,
              selectedId: j,
              onHover: S,
              onSelect: E,
              size: N,
              className: I,
              buttonClassName: P,
              fullWidth: U,
              wrapLabels: T,
              uniform: _,
              selectedColor: L,
              unselectedColor: D,
              focusRing: z,
              variant: R,
              ariaLabel: B,
              ariaLabelledBy: O,
            } = e
          M[0] !== k ? ((t = void 0 === k ? [] : k), (M[0] = k), (M[1] = t)) : (t = M[1])
          let F = t,
            H = void 0 !== U && U,
            V = void 0 !== T && T,
            $ = void 0 === R ? "default" : R,
            q = (0, n.useRef)(null)
          M[2] !== j ? ((r = (e) => e.id === j), (M[2] = j), (M[3] = r)) : (r = M[3])
          let J = F.findIndex(r)
          M[4] !== F.length || M[5] !== J
            ? ((d =
                -1 === J
                  ? void 0
                  : {
                      "--segmented-form-indicator-width": `${100 / F.length}%`,
                      "--segmented-form-indicator-offset": `${100 * J}%`,
                    }),
              (M[4] = F.length),
              (M[5] = J),
              (M[6] = d))
            : (d = M[6])
          let W = d,
            {
              track: K,
              button: G,
              defaultSize: Z,
              fixedSize: Y,
              radius: Q,
              selected: X,
              unselected: ee,
              ring: et,
            } = s[$],
            er = void 0 === Q ? "default" : Q,
            el = void 0 === X ? (void 0 === L ? "segmentedSelected" : L) : X,
            ec = void 0 === ee ? (void 0 === D ? "ghost" : D) : ee,
            eo = void 0 === et ? "inset" : et,
            ei = Y ?? N ?? (void 0 === Z ? "default" : Z),
            en = _ ?? ("icon" === ei && F.length > 2)
          if (
            (M[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = () => {
                  let e = q.current
                  if (null == e) return
                  let t = () => {
                    let t = e.querySelector('button[aria-pressed="true"], a[aria-current="page"]')
                    if (null == t) return
                    let r = t.offsetLeft,
                      l = r + t.offsetWidth,
                      c = e.scrollLeft,
                      o = c + e.clientWidth
                    r < c ? (e.scrollLeft = r) : l > o && (e.scrollLeft = l - e.clientWidth)
                  }
                  if ("u" < typeof ResizeObserver) return void t()
                  let r = new ResizeObserver(t)
                  for (let t of (r.observe(e), e.querySelectorAll("button, a"))) r.observe(t)
                  return () => {
                    r.disconnect()
                  }
                }),
                (M[7] = f))
              : (f = M[7]),
            M[8] !== F || M[9] !== j ? ((p = [F, j]), (M[8] = F), (M[9] = j), (M[10] = p)) : (p = M[10]),
            (0, n.useLayoutEffect)(f, p),
            M[11] !== B ||
              M[12] !== O ||
              M[13] !== ei ||
              M[14] !== I ||
              M[15] !== H ||
              M[16] !== W ||
              M[17] !== J ||
              M[18] !== K ||
              M[19] !== $)
          ) {
            let e = "compact" === ei ? { padding: "p-0.5", inset: "inset-0.5" } : { padding: "p-1", inset: "inset-1" }
            ;((h = q),
              (g = (0, i.A)(
                "relative min-w-0 max-w-full items-center",
                "mode" === $
                  ? [H ? "grid w-full" : "inline-grid", K]
                  : [H ? "flex w-full" : "inline-flex", "hide-scrollbar overflow-x-auto overflow-y-hidden", K],
                "form" === $ && e.padding,
                I,
              )),
              (y = "group"),
              (x = B),
              (m = O),
              (C = u),
              (b =
                "form" === $ && -1 !== J
                  ? (0, l.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, i.A)("pointer-events-none absolute z-10 flex forced-colors:hidden", e.inset),
                      style: W,
                      children: (0, l.jsx)("span", {
                        className:
                          "h-full w-(--segmented-form-indicator-width) rounded-full bg-background-segmented-form-selected shadow-md motion-safe:transition-transform motion-safe:duration-basic motion-safe:ease-in-out ltr:translate-x-(--segmented-form-indicator-offset) rtl:-translate-x-(--segmented-form-indicator-offset) dark:shadow-lg-stronger dark:inset-shadow-2xs dark:inset-shadow-border",
                      }),
                    })
                  : null),
              (M[11] = B),
              (M[12] = O),
              (M[13] = ei),
              (M[14] = I),
              (M[15] = H),
              (M[16] = W),
              (M[17] = J),
              (M[18] = K),
              (M[19] = $),
              (M[20] = h),
              (M[21] = g),
              (M[22] = y),
              (M[23] = x),
              (M[24] = m),
              (M[25] = C),
              (M[26] = b))
          } else ((h = M[20]), (g = M[21]), (y = M[22]), (x = M[23]), (m = M[24]), (C = M[25]), (b = M[26]))
          if (
            (M[27] !== $
              ? ((w =
                  "mode" === $
                    ? (0, l.jsx)("span", {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-x-px top-1/2 z-0 h-8.5 -translate-y-1/2 rounded-full bg-background-mode-toggle-track",
                      })
                    : null),
                (M[27] = $),
                (M[28] = w))
              : (w = M[28]),
            M[29] !== P ||
              M[30] !== G ||
              M[31] !== ei ||
              M[32] !== z ||
              M[33] !== H ||
              M[34] !== S ||
              M[35] !== E ||
              M[36] !== F ||
              M[37] !== er ||
              M[38] !== eo ||
              M[39] !== el ||
              M[40] !== j ||
              M[41] !== en ||
              M[42] !== ec ||
              M[43] !== $ ||
              M[44] !== V)
          ) {
            let e
            ;(M[46] !== P ||
            M[47] !== G ||
            M[48] !== ei ||
            M[49] !== z ||
            M[50] !== H ||
            M[51] !== S ||
            M[52] !== E ||
            M[53] !== er ||
            M[54] !== eo ||
            M[55] !== el ||
            M[56] !== j ||
            M[57] !== en ||
            M[58] !== ec ||
            M[59] !== $ ||
            M[60] !== V
              ? ((e = (e) => {
                  let t = e.id === j,
                    r = e.disabled ?? !1,
                    { id: c, label: n, ariaLabel: s, tooltipContent: u, disabled: d, ...f } = e,
                    p = t
                      ? {
                          color: el,
                          className:
                            "border-mode-toggle-selected bg-background-mode-toggle-selected text-mode-toggle-primary shadow-mode-toggle-selected",
                          current: "page",
                        }
                      : {
                          color: ec,
                          className:
                            "border-transparent text-mode-toggle-inactive hover:text-mode-toggle-primary focus-visible:text-mode-toggle-primary",
                        },
                    h = {
                      unstyled: "mode" === $,
                      color: p.color,
                      focusRing: z ?? eo,
                      size: ei,
                      radius: er,
                      onPointerEnter: null == S || r ? void 0 : () => S(c),
                      uniform: en,
                      "aria-label": s,
                      disabled: r,
                      className: (0, i.A)(
                        H ? "flex-1 justify-center" : "shrink-0",
                        V && "self-stretch py-2",
                        G,
                        "mode" === $ && [
                          "relative z-10 h-full min-w-0 justify-center rounded-full border px-10 text-sm font-medium @max-lg/header-center-actions:px-2.5",
                          p.className,
                        ],
                        P,
                      ),
                      children:
                        "form" === $ || V
                          ? (0, l.jsx)("span", {
                              className: (0, i.A)({
                                "relative z-20": "form" === $,
                                "min-w-0 wrap-anywhere whitespace-normal": V,
                              }),
                              children: n,
                            })
                          : n,
                    },
                    g =
                      null != f.to
                        ? (0, l.jsx)(a.z, { ...f, ...h, "aria-current": p.current }, c)
                        : (0, l.jsx)(a.$, { ...h, onClick: () => E?.(c), "aria-pressed": t }, c)
                  return u ? (0, l.jsx)(o.m, { content: u, children: g }, c) : g
                }),
                (M[46] = P),
                (M[47] = G),
                (M[48] = ei),
                (M[49] = z),
                (M[50] = H),
                (M[51] = S),
                (M[52] = E),
                (M[53] = er),
                (M[54] = eo),
                (M[55] = el),
                (M[56] = j),
                (M[57] = en),
                (M[58] = ec),
                (M[59] = $),
                (M[60] = V),
                (M[61] = e))
              : (e = M[61]),
              (v = F.map(e)),
              (M[29] = P),
              (M[30] = G),
              (M[31] = ei),
              (M[32] = z),
              (M[33] = H),
              (M[34] = S),
              (M[35] = E),
              (M[36] = F),
              (M[37] = er),
              (M[38] = eo),
              (M[39] = el),
              (M[40] = j),
              (M[41] = en),
              (M[42] = ec),
              (M[43] = $),
              (M[44] = V),
              (M[45] = v))
          } else v = M[45]
          return (
            M[62] !== h ||
            M[63] !== g ||
            M[64] !== y ||
            M[65] !== x ||
            M[66] !== m ||
            M[67] !== C ||
            M[68] !== b ||
            M[69] !== w ||
            M[70] !== v
              ? ((A = (0, l.jsxs)("div", {
                  ref: h,
                  className: g,
                  role: y,
                  "aria-label": x,
                  "aria-labelledby": m,
                  onWheel: C,
                  children: [b, w, v],
                })),
                (M[62] = h),
                (M[63] = g),
                (M[64] = y),
                (M[65] = x),
                (M[66] = m),
                (M[67] = C),
                (M[68] = b),
                (M[69] = w),
                (M[70] = v),
                (M[71] = A))
              : (A = M[71]),
            A
          )
        },
      },
    )
  },
  NYUO(e, t, r) {
    var l = r("fo2r"),
      c = r("B81s"),
      o = r("xS4d"),
      i = r("uodG"),
      n = r("OWtl"),
      a = r("OMIV"),
      s = r("jBHQ")
    let u = (0, l.i1)(n.u, ({ hostId: e, consumer: t }, { get: r }) => {
        let l = "panel" === t ? a.JW : s.P
        if (
          !r(l, "2296472986") ||
          !(0, i.Z)({ remoteControlConnectionsState: r(o.h9), slingshotEnabled: r(l, "1042620455") })
        )
          return !1
        let n = "search" === t ? r(c.b9, { hostId: e }, { enabled: !1 }) : r(c.b9, { hostId: e })
        return ("panel" === t || n.isSuccess) && n.data?.requirements?.computerUse?.allowLockedComputerUse !== !1
      }),
      d = (0, l.i1)(n.u, (e, { get: t }) => t(u, { hostId: e, consumer: "panel" })),
      f = (0, l.i1)(n.u, (e, { get: t }) => t(u, { hostId: e, consumer: "search" }))
    r.d(t, {}, { I: d, i: f })
  },
  jPTz(e, t, r) {
    let l = {
      "access-other-devices": "/settings/connections/devices",
      "control-this-mac": "/settings/connections/computer",
      remotes: "/settings/connections/remotes",
      ssh: "/settings/connections/ssh",
      wsl: "/settings/connections/wsl",
    }
    r.d(
      t,
      {},
      {
        A: function (e) {
          return l[e]
        },
      },
    )
  },
  fJ4f(e, t, r) {
    var l = r("fo2r"),
      c = r("ihPm"),
      o = r("xS4d"),
      i = r("OWtl"),
      n = r("OMIV"),
      a = r("IUCH"),
      s = r("M03z")
    let u = (0, l.RD)(i.u, ({ get: e, scope: t }) => {
        let r = e(o.BJ) ?? null,
          l = !e(n.JW, "2055603567")
        return {
          queryKey: ["remote-control-clients", r, l],
          queryFn: () => (0, a.ic)(t, r, { includeBrowserClients: l }),
          staleTime: 3e4,
        }
      }),
      d = (0, l.vU)(i.u, (e, { get: t, scope: r }) => {
        let l = t(c.AP, e),
          o = l?.environmentId
        return {
          enabled: null != o,
          queryKey: ["remote-control-clients", "app-server", e, l?.installationId],
          queryFn: () => (null == o ? Promise.resolve([]) : (0, a.ic)(r, o, { appServerHostId: e })),
          staleTime: 3e4,
        }
      }),
      f = (0, l.vU)(i.u, (e, { get: t, scope: r }) => {
        let l = t(o.BJ) ?? null,
          c = !t(n.JW, "2055603567")
        return {
          enabled: e,
          queryKey: ["remote-control-clients", l, c],
          queryFn: () => (0, a.ic)(r, l, { includeBrowserClients: c }),
          refetchInterval: !!e && 1e3,
          staleTime: 0,
        }
      }),
      p = (0, l.vU)(
        i.u,
        (
          { existingClientIds: e, hostId: t, localRemoteControlClientId: r, waiting: l },
          { get: i, queryClient: u, scope: d },
        ) => {
          let f = null,
            p = null,
            h = !i(n.JW, "2055603567")
          if (l && null == t) f = i(o.BJ) ?? null
          else if (l) {
            let e = i(c.AP, t)
            ;((f = e?.environmentId), (p = e?.installationId))
          }
          let g = [
            "remote-control-clients",
            "waiting-for-added",
            t,
            h,
            null == t ? f : p,
            null == e ? null : Array.from(e).sort(),
            r,
          ]
          return {
            enabled: l && null != e && (null == t || null != f),
            gcTime: 0,
            queryKey: g,
            queryFn: async () => {
              let l = u.getQueryData(g)
              if (null != l || null == e) return l ?? null
              let c = await (0, a.ic)(d, f ?? null, { appServerHostId: t ?? void 0, includeBrowserClients: h })
              return (
                null != t && u.setQueryData(["remote-control-clients", "app-server", t, p], c),
                (0, s.PA)((0, s.uz)(c, r), e)
              )
            },
            refetchInterval: (e) => !!l && null == e.state.data && 1e3,
            staleTime: 0,
          }
        },
        {
          key: function ({ existingClientIds: e, hostId: t, localRemoteControlClientId: r, waiting: l }) {
            return JSON.stringify({
              existingClientIds: null == e ? null : Array.from(e).sort(),
              hostId: t,
              localRemoteControlClientId: r,
              waiting: l,
            })
          },
        },
      )
    r.d(t, {}, { BW: p, MN: d, y8: u, zj: f })
  },
  M03z(e, t, r) {
    function l(e, t) {
      return e?.some((e) => !t.has(e.clientId)) === !0
    }
    r.d(
      t,
      {},
      {
        PA: function (e, t) {
          return null != e && l(e, t) ? (0 === t.size && 1 === e.length ? "connected" : "dismiss") : null
        },
        rr: l,
        uz: function (e, t) {
          if (null != e) return null == t ? e : e.filter((e) => e.clientId !== t)
        },
      },
    )
  },
  uodG(e, t, r) {
    var l = r("niyd"),
      c = r("fo2r"),
      o = r("xS4d"),
      i = r("PIwo")
    function n({ remoteControlConnectionsState: e, slingshotEnabled: t }) {
      return t && (e?.available ?? !0) && e?.accessRequired !== !0
    }
    r.d(
      t,
      {},
      {
        Z: n,
        w: function () {
          let e,
            t = (0, l.c)(3),
            r = (0, c.Ul)(o.h9),
            a = (0, i.mC)()
          return (
            t[0] !== r || t[1] !== a
              ? ((e = n({ remoteControlConnectionsState: r, slingshotEnabled: a })), (t[0] = r), (t[1] = a), (t[2] = e))
              : (e = t[2]),
            e
          )
        },
      },
    )
  },
  UIre(e, t, r) {
    var l = r("WbV5"),
      c = r("ihPm"),
      o = r("GaA7"),
      i = r("kfGJ"),
      n = r("yFN5")
    r.d(
      t,
      {},
      {
        A: async function (e, t, r) {
          let a = t === i.fI ? o.appServices.remoteControlEnvironments : null,
            s = e.get(c.AP, t),
            u = () => (null != a ? (0, n.V)(e, r, { force: !0 }) : (0, l.p)(e, t, r))
          try {
            if ((null != a && (await a.setLocalEnabled({ enabled: r })), !r)) return await u()
            ;(0, c.UV)(e, t, !1)
            let l = (0, c.Hf)(e, t, { ignoreCurrentError: e.get(c.AP, t) === s }),
              o = u()
            return await Promise.race([l, o.then(() => l)])
          } catch (l) {
            throw (r && (0, c.UV)(e, t, !0), l)
          }
        },
      },
    )
  },
  dWmd(e, t, r) {
    var l = r("fo2r"),
      c = r("GaA7"),
      o = r("q77y"),
      i = r("OWtl"),
      n = r("rvFo")
    let a = Promise.resolve(),
      s = (0, l.RD)(i.u, () => ({
        queryFn: ({ signal: e }) => (0, o.P)(c.appServices.computerUseSettings.getAppApprovals(), e),
        queryKey: ["computer-use-app-approvals"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: n.D.ONE_MINUTE,
      })),
      u = (0, l.RD)(i.u, () => ({
        queryFn: ({ signal: e }) => (0, o.P)(c.appServices.computerUseSettings.getMessagesReadDecisions(), e),
        queryKey: ["messages-read-decisions"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: n.D.ONE_MINUTE,
      })),
      d = (0, l.RD)(i.u, () => ({
        queryFn: ({ signal: e }) => (0, o.P)(c.appServices.computerUseSettings.getMessagesSendApprovals(), e),
        queryKey: ["messages-send-approvals"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: n.D.ONE_MINUTE,
      })),
      f = (0, l.RD)(i.u, () => ({
        queryFn: ({ signal: e }) => (0, o.P)(c.appServices.computerUseSettings.getSoundMode(), e),
        queryKey: ["computer-use-sound-mode"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: n.D.FIVE_SECONDS,
      })),
      p = (0, l.RD)(i.u, () => ({
        queryFn: ({ signal: e }) => (0, o.P)(c.appServices.computerUseSettings.getLockedUseState(), e),
        queryKey: ["locked-computer-use"],
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        staleTime: n.D.FIVE_SECONDS,
      }))
    r.d(
      t,
      {},
      {
        Ks: u,
        Nu: async function (e, t, r) {
          return (0, o.P)(c.appServices.computerUseSettings.setMessagesReadDecision(e, t, r))
        },
        OJ: s,
        SW: async function (e) {
          return (0, o.P)(c.appServices.computerUseSettings.removeMessagesSendApproval(e))
        },
        WP: p,
        XF: f,
        Xo: async function (e) {
          return (0, o.P)(c.appServices.computerUseSettings.setMessagesReadAccessPolicy(e))
        },
        Y3: async function (e) {
          return (0, o.P)(c.appServices.computerUseSettings.setMessagesSendAllowAllChats(e))
        },
        Zw: async function (e) {
          return (0, o.P)(c.appServices.computerUseSettings.removeAppApproval(e))
        },
        _o: async function (e) {
          return (0, o.P)(c.appServices.computerUseSettings.setLockedUseEnabled(e))
        },
        rX: d,
        xx: async function (e) {
          return (0, o.P)(c.appServices.computerUseSettings.removeMessagesReadDecision(e))
        },
        yk: async function (e, t) {
          let r = a.then(() => (t.throwIfAborted(), (0, o.P)(c.appServices.computerUseSettings.searchMessagesChats(e))))
          a = r.then(
            () => void 0,
            () => void 0,
          )
          let l = await r
          return (t.throwIfAborted(), l)
        },
        zz: async function (e) {
          return (0, o.P)(c.appServices.computerUseSettings.setSoundMode(e))
        },
      },
    )
  },
  OaxY(e, t, r) {
    let l = (0, r("xvF4").a)({
      name: "cursor-interactive-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.545776, y: 1.544922, width: 17.374702, height: 17.406738 },
        visualBounds: { x: 1.545776, y: 1.544922, width: 17.374702, height: 17.406738 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.545776, y: 1.544922, width: 17.374702, height: 17.406738 },
        center: { x: 10.233127, y: 10.248291 },
        insets: { top: 1.544922, right: 1.079522, bottom: 1.04834, left: 1.545776 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.233127, y: 10.248291 },
          foreground: { x: 10.233127, y: 10.248291 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.82813 11.64063c-0.375-1.125 0.71875-2.20313 1.84375-1.8125l6.28125 2.1875c1.23437 0.4375 1.3125 2.14062 0.125 2.6875l-2.29688 1.03125c-0.01562 0-0.03125 0.01562-0.04687 0.04687l-1.1875 2.375c-0.57813 1.15625-2.26563 1.03125-2.67188-0.20312l-2.04687-6.3125zM11.23438 11.09375c-0.09375-0.03125-0.17188 0.04688-0.14063 0.14063l2.04688 6.3125c0.01562 0.03125 0.03125 0.04687 0.04687 0.04687 0.01563 0.01563 0.03125 0.03125 0.0625 0.03125 0.01563 0 0.04688 0 0.0625-0.01562 0.01563 0 0.03125-0.01563 0.04688-0.04688l1.1875-2.375c0.14062-0.29687 0.39062-0.53125 0.6875-0.67187l2.29687-1.03125c0.03125-0.01563 0.03125-0.03125 0.04688-0.04688 0-0.01562 0.01562-0.03125 0.01562-0.0625 0-0.03125-0.01562-0.04687-0.01562-0.0625-0.01563-0.01562-0.03125-0.01562-0.0625-0.03125l-6.28125-2.1875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M5.45313 12.51563c0.25-0.25 0.67187-0.25 0.9375 0 0.26562 0.26562 0.26562 0.6875 0 0.95312l-1.76563 1.76563c-0.26562 0.25-0.6875 0.25-0.9375 0-0.26562-0.26563-0.26562-0.6875 0-0.95313l1.76563-1.76562z" fill="currentColor"/> <path d="M2.39063 6.875l2.40625 0.64063c0.35937 0.09375 0.5625 0.46875 0.46875 0.8125-0.09375 0.35937-0.45313 0.57812-0.8125 0.46875l-2.40625-0.64063c-0.35938-0.09375-0.57813-0.45312-0.48438-0.8125 0.09375-0.35937 0.46875-0.5625 0.82813-0.46875z" fill="currentColor"/> <path d="M14.28125 3.6875c0.26563-0.26562 0.6875-0.26562 0.95313 0 0.25 0.25 0.25 0.67188 0 0.9375l-1.76563 1.76563c-0.26562 0.26562-0.6875 0.26562-0.95312 0-0.25-0.26563-0.25-0.6875 0-0.9375l1.76562-1.76563z" fill="currentColor"/> <path d="M7.34375 1.5625c0.35938-0.09375 0.71875 0.125 0.8125 0.46875l0.64063 2.42188c0.10937 0.35937-0.10938 0.71875-0.46875 0.8125-0.34375 0.09375-0.71875-0.10938-0.8125-0.46875l-0.64063-2.42188c-0.09375-0.34375 0.10938-0.71875 0.46875-0.8125z" fill="currentColor"/>',
      ],
    })
    r.d(t, {}, { h: l })
  },
  GIZ9(e, t, r) {
    let l = (0, r("xvF4").a)({
      name: "smartphone-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 4.584961, y: 1.834961, width: 10.830078, height: 16.330078 },
        visualBounds: { x: 4.584961, y: 1.834961, width: 10.830078, height: 16.330078 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.584961, y: 1.834961, width: 10.830078, height: 16.330078 },
        center: { x: 10, y: 10 },
        insets: { top: 1.834961, right: 4.584961, bottom: 1.834961, left: 4.584961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.90625 4.48438c0.35938 0 0.67188 0.29687 0.67188 0.67187 0 0.35938-0.3125 0.65625-0.67188 0.65625h-1.73437c-0.35938 0-0.65625-0.29687-0.65625-0.65625 0-0.375 0.29687-0.67187 0.65625-0.67187h1.73437z" fill="currentColor"/> <path d="M12.42188 1.82813c1.65625 0 3 1.34375 3 3v10.34375c0 1.65625-1.34375 3-3 3h-4.84375c-1.65625 0-3-1.34375-3-3v-10.34375c0-1.65625 1.34375-3 3-3h4.84375zM7.57813 3.17188c-0.92188 0-1.65625 0.73437-1.65625 1.65625v10.34375c0 0.92187 0.73437 1.65625 1.65625 1.65625h4.84375c0.92187 0 1.65625-0.73438 1.65625-1.65625v-10.34375c0-0.92188-0.73438-1.65625-1.65625-1.65625h-4.84375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    r.d(t, {}, { Y: l })
  },
  NLx4(e, t, r) {
    let l = (0, r("xvF4").a)({
      name: "sun-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.005859, y: 1.001953, width: 17.99707, height: 17.996094 },
        visualBounds: { x: 1.005859, y: 1.001953, width: 17.99707, height: 17.996094 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.005859, y: 1.001953, width: 17.99707, height: 17.996094 },
        center: { x: 10.004394, y: 10 },
        insets: { top: 1.001953, right: 0.997071, bottom: 1.001953, left: 1.005859 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10.004394, y: 10 }, foreground: { x: 10.004394, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 16.42188c0.375 0 0.67188 0.29687 0.67188 0.65625v1.25c0 0.375-0.29688 0.67187-0.67188 0.67187-0.35937 0-0.67187-0.29687-0.67187-0.67187v-1.25c0-0.35938 0.3125-0.65625 0.67187-0.65625z" fill="currentColor"/> <path d="M14.67188 14.65625c0.25-0.25 0.67187-0.25 0.9375 0l0.76562 0.76563c0.25 0.25 0.25 0.6875 0 0.9375-0.26562 0.26562-0.6875 0.26562-0.9375 0l-0.76562-0.76563c-0.26563-0.25-0.26563-0.67187 0-0.9375z" fill="currentColor"/> <path d="M4.40625 14.65625c0.25-0.26562 0.67188-0.26562 0.9375 0 0.25 0.26563 0.25 0.6875 0 0.9375l-0.76562 0.76563c-0.26563 0.26562-0.6875 0.26562-0.9375 0-0.26563-0.26563-0.26563-0.6875 0-0.9375l0.76562-0.76563z" fill="currentColor"/> <path d="M10 5.17188c2.67188 0 4.82813 2.15625 4.82813 4.82812 0 2.67188-2.15625 4.82813-4.82813 4.82813-2.67187 0-4.82812-2.15625-4.82812-4.82813 0-2.67187 2.15625-4.82812 4.82812-4.82812zM10 6.5c-1.9375 0-3.5 1.5625-3.5 3.5 0 1.9375 1.5625 3.5 3.5 3.5 1.9375 0 3.5-1.5625 3.5-3.5 0-1.9375-1.5625-3.5-3.5-3.5z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M2.92188 9.32813c0.35937 0 0.65625 0.29687 0.67187 0.67187-0.01562 0.35938-0.3125 0.65625-0.67187 0.65625h-1.25c-0.375 0-0.67188-0.29687-0.67188-0.65625 0-0.375 0.29688-0.67187 0.67188-0.67187h1.25z" fill="currentColor"/> <path d="M18.34375 9.32813c0.35938 0 0.65625 0.29687 0.65625 0.67187 0 0.35938-0.29687 0.65625-0.65625 0.65625h-1.25c-0.375 0-0.67187-0.29687-0.67187-0.65625 0-0.375 0.29687-0.67187 0.67187-0.67187h1.25z" fill="currentColor"/> <path d="M3.64063 3.64063c0.26562-0.26563 0.6875-0.26563 0.9375 0l0.76562 0.75c0.26563 0.26562 0.26563 0.6875 0 0.95312-0.25 0.25-0.67187 0.25-0.9375 0l-0.76562-0.76562c-0.25-0.26563-0.25-0.6875 0-0.9375z" fill="currentColor"/> <path d="M15.42188 3.64063c0.26562-0.26563 0.6875-0.26563 0.9375 0 0.26562 0.25 0.26562 0.67187 0 0.9375l-0.75 0.76562c-0.26563 0.25-0.6875 0.25-0.95313 0-0.25-0.26562-0.25-0.6875 0-0.95312l0.76563-0.75z" fill="currentColor"/> <path d="M10 1c0.375 0 0.67188 0.29688 0.67188 0.67188v1.25c0 0.35937-0.29688 0.65625-0.67188 0.65625-0.35937 0-0.67187-0.29688-0.67187-0.65625v-1.25c0-0.375 0.3125-0.67188 0.67187-0.67188z" fill="currentColor"/>',
      ],
    })
    r.d(t, {}, { j: l })
  },
}
//# sourceMappingURL=996150.c8fac073e6.js.map
