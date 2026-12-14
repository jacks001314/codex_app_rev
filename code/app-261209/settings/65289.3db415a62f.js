export const __rspack_esm_ids = [65289]
export const __webpack_modules__ = {
  f8lQ(e) {
    var t = {
      single_source_shortest_paths: function (e, s, r) {
        var n,
          i,
          a,
          o,
          l,
          c,
          d,
          u = {},
          f = {}
        f[s] = 0
        var h = t.PriorityQueue.make()
        for (h.push(s, 0); !h.empty();)
          for (a in ((i = (n = h.pop()).value), (o = n.cost), (l = e[i] || {})))
            l.hasOwnProperty(a) &&
              ((c = o + l[a]), (d = f[a]), (void 0 === f[a] || d > c) && ((f[a] = c), h.push(a, c), (u[a] = i)))
        if (void 0 !== r && void 0 === f[r]) throw Error(["Could not find a path from ", s, " to ", r, "."].join(""))
        return u
      },
      extract_shortest_path_from_predecessor_list: function (e, t) {
        for (var s = [], r = t; r;) (s.push(r), e[r], (r = e[r]))
        return (s.reverse(), s)
      },
      find_path: function (e, s, r) {
        var n = t.single_source_shortest_paths(e, s, r)
        return t.extract_shortest_path_from_predecessor_list(n, r)
      },
      PriorityQueue: {
        make: function (e) {
          var s,
            r = t.PriorityQueue,
            n = {}
          for (s in ((e = e || {}), r)) r.hasOwnProperty(s) && (n[s] = r[s])
          return ((n.queue = []), (n.sorter = e.sorter || r.default_sorter), n)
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
  rFhZ(e, t, s) {
    let r = s("VJml"),
      n = s("GN25"),
      i = s("g2wZ"),
      a = s("du2n")
    function o(e, t, s, i, a) {
      let o = [].slice.call(arguments, 1),
        l = o.length,
        c = "function" == typeof o[l - 1]
      if (!c && !r()) throw Error("Callback required as last argument")
      if (c) {
        if (l < 2) throw Error("Too few arguments provided")
        2 === l
          ? ((a = s), (s = t), (t = i = void 0))
          : 3 === l &&
            (t.getContext && void 0 === a ? ((a = i), (i = void 0)) : ((a = i), (i = s), (s = t), (t = void 0)))
      } else {
        if (l < 1) throw Error("Too few arguments provided")
        return (
          1 === l ? ((s = t), (t = i = void 0)) : 2 !== l || t.getContext || ((i = s), (s = t), (t = void 0)),
          new Promise(function (r, a) {
            try {
              let a = n.create(s, i)
              r(e(a, t, i))
            } catch (e) {
              a(e)
            }
          })
        )
      }
      try {
        let r = n.create(s, i)
        a(null, e(r, t, i))
      } catch (e) {
        a(e)
      }
    }
    ;((t.vt = n.create),
      o.bind(null, i.render),
      o.bind(null, i.renderToDataURL),
      o.bind(null, function (e, t, s) {
        return a.render(e, s)
      }))
  },
  VJml(e) {
    e.exports = function () {
      return "function" == typeof Promise && Promise.prototype && Promise.prototype.then
    }
  },
  NxDs(e, t, s) {
    let r = s("YBfX").getSymbolSize
    ;((t.getRowColCoords = function (e) {
      if (1 === e) return []
      let t = Math.floor(e / 7) + 2,
        s = r(e),
        n = 145 === s ? 26 : 2 * Math.ceil((s - 13) / (2 * t - 2)),
        i = [s - 7]
      for (let e = 1; e < t - 1; e++) i[e] = i[e - 1] - n
      return (i.push(6), i.reverse())
    }),
      (t.getPositions = function (e) {
        let s = [],
          r = t.getRowColCoords(e),
          n = r.length
        for (let e = 0; e < n; e++)
          for (let t = 0; t < n; t++)
            (0 !== e || 0 !== t) && (0 !== e || t !== n - 1) && (e !== n - 1 || 0 !== t) && s.push([r[e], r[t]])
        return s
      }))
  },
  XrtS(e, t, s) {
    let r = s("VFGm"),
      n = [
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
    function i(e) {
      ;((this.mode = r.ALPHANUMERIC), (this.data = e))
    }
    ;((i.getBitsLength = function (e) {
      return 11 * Math.floor(e / 2) + (e % 2) * 6
    }),
      (i.prototype.getLength = function () {
        return this.data.length
      }),
      (i.prototype.getBitsLength = function () {
        return i.getBitsLength(this.data.length)
      }),
      (i.prototype.write = function (e) {
        let t
        for (t = 0; t + 2 <= this.data.length; t += 2) {
          let s = 45 * n.indexOf(this.data[t])
          ;((s += n.indexOf(this.data[t + 1])), e.put(s, 11))
        }
        this.data.length % 2 && e.put(n.indexOf(this.data[t]), 6)
      }),
      (e.exports = i))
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
        for (let s = 0; s < t; s++) this.putBit(((e >>> (t - s - 1)) & 1) == 1)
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
    ;((t.prototype.set = function (e, t, s, r) {
      let n = e * this.size + t
      ;((this.data[n] = s), r && (this.reservedBit[n] = !0))
    }),
      (t.prototype.get = function (e, t) {
        return this.data[e * this.size + t]
      }),
      (t.prototype.xor = function (e, t, s) {
        this.data[e * this.size + t] ^= s
      }),
      (t.prototype.isReserved = function (e, t) {
        return this.reservedBit[e * this.size + t]
      }),
      (e.exports = t))
  },
  dees(e, t, s) {
    let r = s("VFGm")
    function n(e) {
      ;((this.mode = r.BYTE),
        "string" == typeof e ? (this.data = new TextEncoder().encode(e)) : (this.data = new Uint8Array(e)))
    }
    ;((n.getBitsLength = function (e) {
      return 8 * e
    }),
      (n.prototype.getLength = function () {
        return this.data.length
      }),
      (n.prototype.getBitsLength = function () {
        return n.getBitsLength(this.data.length)
      }),
      (n.prototype.write = function (e) {
        for (let t = 0, s = this.data.length; t < s; t++) e.put(this.data[t], 8)
      }),
      (e.exports = n))
  },
  lbSx(e, t, s) {
    let r = s("Uv0t"),
      n = [
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4,
        5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6, 11, 16, 19, 6,
        13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21,
        29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33,
        45, 54, 18, 35, 48, 57, 19, 37, 51, 60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47,
        65, 77, 25, 49, 68, 81,
      ],
      i = [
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
        case r.L:
          return n[(e - 1) * 4 + 0]
        case r.M:
          return n[(e - 1) * 4 + 1]
        case r.Q:
          return n[(e - 1) * 4 + 2]
        case r.H:
          return n[(e - 1) * 4 + 3]
        default:
          return
      }
    }),
      (t.getTotalCodewordsCount = function (e, t) {
        switch (t) {
          case r.L:
            return i[(e - 1) * 4 + 0]
          case r.M:
            return i[(e - 1) * 4 + 1]
          case r.Q:
            return i[(e - 1) * 4 + 2]
          case r.H:
            return i[(e - 1) * 4 + 3]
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
      (t.from = function (e, s) {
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
          return s
        }
      }))
  },
  IibT(e, t, s) {
    let r = s("YBfX").getSymbolSize
    t.getPositions = function (e) {
      let t = r(e)
      return [
        [0, 0],
        [t - 7, 0],
        [0, t - 7],
      ]
    }
  },
  gdIu(e, t, s) {
    let r = s("YBfX"),
      n = r.getBCHDigit(1335)
    t.getEncodedBits = function (e, t) {
      let s = (e.bit << 3) | t,
        i = s << 10
      for (; r.getBCHDigit(i) - n >= 0;) i ^= 1335 << (r.getBCHDigit(i) - n)
      return ((s << 10) | i) ^ 21522
    }
  },
  aaID(e, t) {
    let s = new Uint8Array(512),
      r = new Uint8Array(256),
      n = 1
    for (let e = 0; e < 255; e++) ((s[e] = n), (r[n] = e), 256 & (n <<= 1) && (n ^= 285))
    for (let e = 255; e < 512; e++) s[e] = s[e - 255]
    ;((t.exp = function (e) {
      return s[e]
    }),
      (t.mul = function (e, t) {
        return 0 === e || 0 === t ? 0 : s[r[e] + r[t]]
      }))
  },
  MEGq(e, t, s) {
    let r = s("VFGm"),
      n = s("YBfX")
    function i(e) {
      ;((this.mode = r.KANJI), (this.data = e))
    }
    ;((i.getBitsLength = function (e) {
      return 13 * e
    }),
      (i.prototype.getLength = function () {
        return this.data.length
      }),
      (i.prototype.getBitsLength = function () {
        return i.getBitsLength(this.data.length)
      }),
      (i.prototype.write = function (e) {
        let t
        for (t = 0; t < this.data.length; t++) {
          let s = n.toSJIS(this.data[t])
          if (s >= 33088 && s <= 40956) s -= 33088
          else if (s >= 57408 && s <= 60351) s -= 49472
          else throw Error("Invalid SJIS character: " + this.data[t] + "\nMake sure your charset is UTF-8")
          ;((s = ((s >>> 8) & 255) * 192 + (255 & s)), e.put(s, 13))
        }
      }),
      (e.exports = i))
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
          s = 0,
          r = 0,
          n = 0,
          i = null,
          a = null
        for (let o = 0; o < t; o++) {
          ;((r = n = 0), (i = a = null))
          for (let l = 0; l < t; l++) {
            let t = e.get(o, l)
            ;(t === i ? r++ : (r >= 5 && (s += 3 + (r - 5)), (i = t), (r = 1)),
              (t = e.get(l, o)) === a ? n++ : (n >= 5 && (s += 3 + (n - 5)), (a = t), (n = 1)))
          }
          ;(r >= 5 && (s += 3 + (r - 5)), n >= 5 && (s += 3 + (n - 5)))
        }
        return s
      }),
      (t.getPenaltyN2 = function (e) {
        let t = e.size,
          s = 0
        for (let r = 0; r < t - 1; r++)
          for (let n = 0; n < t - 1; n++) {
            let t = e.get(r, n) + e.get(r, n + 1) + e.get(r + 1, n) + e.get(r + 1, n + 1)
            ;(4 === t || 0 === t) && s++
          }
        return 3 * s
      }),
      (t.getPenaltyN3 = function (e) {
        let t = e.size,
          s = 0,
          r = 0,
          n = 0
        for (let i = 0; i < t; i++) {
          r = n = 0
          for (let a = 0; a < t; a++)
            ((r = ((r << 1) & 2047) | e.get(i, a)),
              a >= 10 && (1488 === r || 93 === r) && s++,
              (n = ((n << 1) & 2047) | e.get(a, i)),
              a >= 10 && (1488 === n || 93 === n) && s++)
        }
        return 40 * s
      }),
      (t.getPenaltyN4 = function (e) {
        let t = 0,
          s = e.data.length
        for (let r = 0; r < s; r++) t += e.data[r]
        return 10 * Math.abs(Math.ceil((100 * t) / s / 5) - 10)
      }),
      (t.applyMask = function (e, s) {
        let r = s.size
        for (let n = 0; n < r; n++)
          for (let i = 0; i < r; i++)
            s.isReserved(i, n) ||
              s.xor(
                i,
                n,
                (function (e, s, r) {
                  switch (e) {
                    case t.Patterns.PATTERN000:
                      return (s + r) % 2 == 0
                    case t.Patterns.PATTERN001:
                      return s % 2 == 0
                    case t.Patterns.PATTERN010:
                      return r % 3 == 0
                    case t.Patterns.PATTERN011:
                      return (s + r) % 3 == 0
                    case t.Patterns.PATTERN100:
                      return (Math.floor(s / 2) + Math.floor(r / 3)) % 2 == 0
                    case t.Patterns.PATTERN101:
                      return ((s * r) % 2) + ((s * r) % 3) == 0
                    case t.Patterns.PATTERN110:
                      return (((s * r) % 2) + ((s * r) % 3)) % 2 == 0
                    case t.Patterns.PATTERN111:
                      return (((s * r) % 3) + ((s + r) % 2)) % 2 == 0
                    default:
                      throw Error("bad maskPattern:" + e)
                  }
                })(e, i, n),
              )
      }),
      (t.getBestMask = function (e, s) {
        let r = Object.keys(t.Patterns).length,
          n = 0,
          i = 1 / 0
        for (let a = 0; a < r; a++) {
          ;(s(a), t.applyMask(a, e))
          let r = t.getPenaltyN1(e) + t.getPenaltyN2(e) + t.getPenaltyN3(e) + t.getPenaltyN4(e)
          ;(t.applyMask(a, e), r < i && ((i = r), (n = a)))
        }
        return n
      }))
  },
  VFGm(e, t, s) {
    let r = s("Y8xa"),
      n = s("fFdr")
    ;((t.NUMERIC = { id: "Numeric", bit: 1, ccBits: [10, 12, 14] }),
      (t.ALPHANUMERIC = { id: "Alphanumeric", bit: 2, ccBits: [9, 11, 13] }),
      (t.BYTE = { id: "Byte", bit: 4, ccBits: [8, 16, 16] }),
      (t.KANJI = { id: "Kanji", bit: 8, ccBits: [8, 10, 12] }),
      (t.MIXED = { bit: -1 }),
      (t.getCharCountIndicator = function (e, t) {
        if (!e.ccBits) throw Error("Invalid mode: " + e)
        if (!r.isValid(t)) throw Error("Invalid version: " + t)
        return t >= 1 && t < 10 ? e.ccBits[0] : t < 27 ? e.ccBits[1] : e.ccBits[2]
      }),
      (t.getBestModeForData = function (e) {
        return n.testNumeric(e) ? t.NUMERIC : n.testAlphanumeric(e) ? t.ALPHANUMERIC : n.testKanji(e) ? t.KANJI : t.BYTE
      }),
      (t.toString = function (e) {
        if (e && e.id) return e.id
        throw Error("Invalid mode")
      }),
      (t.isValid = function (e) {
        return e && e.bit && e.ccBits
      }),
      (t.from = function (e, s) {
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
          return s
        }
      }))
  },
  meD9(e, t, s) {
    let r = s("VFGm")
    function n(e) {
      ;((this.mode = r.NUMERIC), (this.data = e.toString()))
    }
    ;((n.getBitsLength = function (e) {
      return 10 * Math.floor(e / 3) + (e % 3 ? (e % 3) * 3 + 1 : 0)
    }),
      (n.prototype.getLength = function () {
        return this.data.length
      }),
      (n.prototype.getBitsLength = function () {
        return n.getBitsLength(this.data.length)
      }),
      (n.prototype.write = function (e) {
        let t, s
        for (t = 0; t + 3 <= this.data.length; t += 3) ((s = parseInt(this.data.substr(t, 3), 10)), e.put(s, 10))
        let r = this.data.length - t
        r > 0 && ((s = parseInt(this.data.substr(t), 10)), e.put(s, 3 * r + 1))
      }),
      (e.exports = n))
  },
  CyKQ(e, t, s) {
    let r = s("aaID")
    ;((t.mul = function (e, t) {
      let s = new Uint8Array(e.length + t.length - 1)
      for (let n = 0; n < e.length; n++) for (let i = 0; i < t.length; i++) s[n + i] ^= r.mul(e[n], t[i])
      return s
    }),
      (t.mod = function (e, t) {
        let s = new Uint8Array(e)
        for (; s.length - t.length >= 0;) {
          let e = s[0]
          for (let n = 0; n < t.length; n++) s[n] ^= r.mul(t[n], e)
          let n = 0
          for (; n < s.length && 0 === s[n];) n++
          s = s.slice(n)
        }
        return s
      }),
      (t.generateECPolynomial = function (e) {
        let s = new Uint8Array([1])
        for (let n = 0; n < e; n++) s = t.mul(s, new Uint8Array([1, r.exp(n)]))
        return s
      }))
  },
  GN25(e, t, s) {
    let r = s("YBfX"),
      n = s("Uv0t"),
      i = s("PrMp"),
      a = s("QOw5"),
      o = s("NxDs"),
      l = s("IibT"),
      c = s("LE59"),
      d = s("lbSx"),
      u = s("F0J9"),
      f = s("SIJL"),
      h = s("gdIu"),
      g = s("VFGm"),
      p = s("qjFV")
    function m(e, t, s) {
      let r,
        n,
        i = e.size,
        a = h.getEncodedBits(t, s)
      for (r = 0; r < 15; r++)
        ((n = ((a >> r) & 1) == 1),
          r < 6 ? e.set(r, 8, n, !0) : r < 8 ? e.set(r + 1, 8, n, !0) : e.set(i - 15 + r, 8, n, !0),
          r < 8 ? e.set(8, i - r - 1, n, !0) : r < 9 ? e.set(8, 15 - r - 1 + 1, n, !0) : e.set(8, 15 - r - 1, n, !0))
      e.set(i - 8, 8, 1, !0)
    }
    t.create = function (e, t) {
      let s, h
      if (void 0 === e || "" === e) throw Error("No input text")
      let y = n.M
      return (
        void 0 !== t &&
          ((y = n.from(t.errorCorrectionLevel, n.M)),
          (s = f.from(t.version)),
          (h = c.from(t.maskPattern)),
          t.toSJISFunc && r.setToSJISFunction(t.toSJISFunc)),
        (function (e, t, s, n) {
          let h
          if (Array.isArray(e)) h = p.fromArray(e)
          else if ("string" == typeof e) {
            let r = t
            if (!r) {
              let t = p.rawSplit(e)
              r = f.getBestVersionForData(t, s)
            }
            h = p.fromString(e, r || 40)
          } else throw Error("Invalid data")
          let y = f.getBestVersionForData(h, s)
          if (!y) throw Error("The amount of data is too big to be stored in a QR Code")
          if (t) {
            if (t < y)
              throw Error(
                "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " +
                  y +
                  ".\n",
              )
          } else t = y
          let x = (function (e, t, s) {
              let n = new i()
              s.forEach(function (t) {
                ;(n.put(t.mode.bit, 4), n.put(t.getLength(), g.getCharCountIndicator(t.mode, e)), t.write(n))
              })
              let a = (r.getSymbolTotalCodewords(e) - d.getTotalCodewordsCount(e, t)) * 8
              for (n.getLengthInBits() + 4 <= a && n.put(0, 4); n.getLengthInBits() % 8 != 0;) n.putBit(0)
              let o = (a - n.getLengthInBits()) / 8
              for (let e = 0; e < o; e++) n.put(e % 2 ? 17 : 236, 8)
              return (function (e, t, s) {
                let n,
                  i,
                  a = r.getSymbolTotalCodewords(t),
                  o = a - d.getTotalCodewordsCount(t, s),
                  l = d.getBlocksCount(t, s),
                  c = a % l,
                  f = l - c,
                  h = Math.floor(a / l),
                  g = Math.floor(o / l),
                  p = g + 1,
                  m = h - g,
                  y = new u(m),
                  x = 0,
                  v = Array(l),
                  b = Array(l),
                  w = 0,
                  A = new Uint8Array(e.buffer)
                for (let e = 0; e < l; e++) {
                  let t = e < f ? g : p
                  ;((v[e] = A.slice(x, x + t)), (b[e] = y.encode(v[e])), (x += t), (w = Math.max(w, t)))
                }
                let M = new Uint8Array(a),
                  j = 0
                for (n = 0; n < w; n++) for (i = 0; i < l; i++) n < v[i].length && (M[j++] = v[i][n])
                for (n = 0; n < m; n++) for (i = 0; i < l; i++) M[j++] = b[i][n]
                return M
              })(n, e, t)
            })(t, s, h),
            v = new a(r.getSymbolSize(t))
          !(function (e, t) {
            let s = e.size,
              r = l.getPositions(t)
            for (let t = 0; t < r.length; t++) {
              let n = r[t][0],
                i = r[t][1]
              for (let t = -1; t <= 7; t++)
                if (!(n + t <= -1) && !(s <= n + t))
                  for (let r = -1; r <= 7; r++)
                    i + r <= -1 ||
                      s <= i + r ||
                      ((t >= 0 && t <= 6 && (0 === r || 6 === r)) ||
                      (r >= 0 && r <= 6 && (0 === t || 6 === t)) ||
                      (t >= 2 && t <= 4 && r >= 2 && r <= 4)
                        ? e.set(n + t, i + r, !0, !0)
                        : e.set(n + t, i + r, !1, !0))
            }
          })(v, t)
          let b = v.size
          for (let e = 8; e < b - 8; e++) {
            let t = e % 2 == 0
            ;(v.set(e, 6, t, !0), v.set(6, e, t, !0))
          }
          return (
            !(function (e, t) {
              let s = o.getPositions(t)
              for (let t = 0; t < s.length; t++) {
                let r = s[t][0],
                  n = s[t][1]
                for (let t = -2; t <= 2; t++)
                  for (let s = -2; s <= 2; s++)
                    -2 === t || 2 === t || -2 === s || 2 === s || (0 === t && 0 === s)
                      ? e.set(r + t, n + s, !0, !0)
                      : e.set(r + t, n + s, !1, !0)
              }
            })(v, t),
            m(v, s, 0),
            t >= 7 &&
              (function (e, t) {
                let s,
                  r,
                  n,
                  i = e.size,
                  a = f.getEncodedBits(t)
                for (let t = 0; t < 18; t++)
                  ((s = Math.floor(t / 3)),
                    (r = (t % 3) + i - 8 - 3),
                    (n = ((a >> t) & 1) == 1),
                    e.set(s, r, n, !0),
                    e.set(r, s, n, !0))
              })(v, t),
            !(function (e, t) {
              let s = e.size,
                r = -1,
                n = s - 1,
                i = 7,
                a = 0
              for (let o = s - 1; o > 0; o -= 2)
                for (6 === o && o--; ;) {
                  for (let s = 0; s < 2; s++)
                    if (!e.isReserved(n, o - s)) {
                      let r = !1
                      ;(a < t.length && (r = ((t[a] >>> i) & 1) == 1), e.set(n, o - s, r), -1 == --i && (a++, (i = 7)))
                    }
                  if ((n += r) < 0 || s <= n) {
                    ;((n -= r), (r = -r))
                    break
                  }
                }
            })(v, x),
            isNaN(n) && (n = c.getBestMask(v, m.bind(null, v, s))),
            c.applyMask(n, v),
            m(v, s, n),
            { modules: v, version: t, errorCorrectionLevel: s, maskPattern: n, segments: h }
          )
        })(e, s, y, h)
      )
    }
  },
  F0J9(e, t, s) {
    let r = s("CyKQ")
    function n(e) {
      ;((this.genPoly = void 0), (this.degree = e), this.degree && this.initialize(this.degree))
    }
    ;((n.prototype.initialize = function (e) {
      ;((this.degree = e), (this.genPoly = r.generateECPolynomial(this.degree)))
    }),
      (n.prototype.encode = function (e) {
        if (!this.genPoly) throw Error("Encoder not initialized")
        let t = new Uint8Array(e.length + this.degree)
        t.set(e)
        let s = r.mod(t, this.genPoly),
          n = this.degree - s.length
        if (n > 0) {
          let e = new Uint8Array(this.degree)
          return (e.set(s, n), e)
        }
        return s
      }),
      (e.exports = n))
  },
  fFdr(e, t) {
    let s = "[0-9]+",
      r =
        "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+",
      n = "(?:(?![A-Z0-9 $%*+\\-./:]|" + (r = r.replace(/u/g, "\\u")) + ")(?:.|[\r\n]))+"
    ;((t.KANJI = RegExp(r, "g")),
      (t.BYTE_KANJI = RegExp("[^A-Z0-9 $%*+\\-./:]+", "g")),
      (t.BYTE = RegExp(n, "g")),
      (t.NUMERIC = RegExp(s, "g")),
      (t.ALPHANUMERIC = RegExp("[A-Z $%*+\\-./:]+", "g")))
    let i = RegExp("^" + r + "$"),
      a = RegExp("^" + s + "$"),
      o = RegExp("^[A-Z0-9 $%*+\\-./:]+$")
    ;((t.testKanji = function (e) {
      return i.test(e)
    }),
      (t.testNumeric = function (e) {
        return a.test(e)
      }),
      (t.testAlphanumeric = function (e) {
        return o.test(e)
      }))
  },
  qjFV(e, t, s) {
    let r = s("VFGm"),
      n = s("meD9"),
      i = s("XrtS"),
      a = s("dees"),
      o = s("MEGq"),
      l = s("fFdr"),
      c = s("YBfX"),
      d = s("f8lQ")
    function u(e) {
      return unescape(encodeURIComponent(e)).length
    }
    function f(e, t, s) {
      let r,
        n = []
      for (; null !== (r = e.exec(s));) n.push({ data: r[0], index: r.index, mode: t, length: r[0].length })
      return n
    }
    function h(e) {
      let t,
        s,
        n = f(l.NUMERIC, r.NUMERIC, e),
        i = f(l.ALPHANUMERIC, r.ALPHANUMERIC, e)
      return (
        c.isKanjiModeEnabled()
          ? ((t = f(l.BYTE, r.BYTE, e)), (s = f(l.KANJI, r.KANJI, e)))
          : ((t = f(l.BYTE_KANJI, r.BYTE, e)), (s = [])),
        n
          .concat(i, t, s)
          .sort(function (e, t) {
            return e.index - t.index
          })
          .map(function (e) {
            return { data: e.data, mode: e.mode, length: e.length }
          })
      )
    }
    function g(e, t) {
      switch (t) {
        case r.NUMERIC:
          return n.getBitsLength(e)
        case r.ALPHANUMERIC:
          return i.getBitsLength(e)
        case r.KANJI:
          return o.getBitsLength(e)
        case r.BYTE:
          return a.getBitsLength(e)
      }
    }
    function p(e, t) {
      let s,
        l = r.getBestModeForData(e)
      if ((s = r.from(t, l)) !== r.BYTE && s.bit < l.bit)
        throw Error(
          '"' + e + '" cannot be encoded with mode ' + r.toString(s) + ".\n Suggested mode is: " + r.toString(l),
        )
      switch ((s === r.KANJI && !c.isKanjiModeEnabled() && (s = r.BYTE), s)) {
        case r.NUMERIC:
          return new n(e)
        case r.ALPHANUMERIC:
          return new i(e)
        case r.KANJI:
          return new o(e)
        case r.BYTE:
          return new a(e)
      }
    }
    ;((t.fromArray = function (e) {
      return e.reduce(function (e, t) {
        return ("string" == typeof t ? e.push(p(t, null)) : t.data && e.push(p(t.data, t.mode)), e)
      }, [])
    }),
      (t.fromString = function (e, s) {
        let n = (function (e, t) {
            let s = {},
              n = { start: {} },
              i = ["start"]
            for (let a = 0; a < e.length; a++) {
              let o = e[a],
                l = []
              for (let e = 0; e < o.length; e++) {
                let c = o[e],
                  d = "" + a + e
                ;(l.push(d), (s[d] = { node: c, lastCount: 0 }), (n[d] = {}))
                for (let e = 0; e < i.length; e++) {
                  let a = i[e]
                  s[a] && s[a].node.mode === c.mode
                    ? ((n[a][d] = g(s[a].lastCount + c.length, c.mode) - g(s[a].lastCount, c.mode)),
                      (s[a].lastCount += c.length))
                    : (s[a] && (s[a].lastCount = c.length),
                      (n[a][d] = g(c.length, c.mode) + 4 + r.getCharCountIndicator(c.mode, t)))
                }
              }
              i = l
            }
            for (let e = 0; e < i.length; e++) n[i[e]].end = 0
            return { map: n, table: s }
          })(
            (function (e) {
              let t = []
              for (let s = 0; s < e.length; s++) {
                let n = e[s]
                switch (n.mode) {
                  case r.NUMERIC:
                    t.push([
                      n,
                      { data: n.data, mode: r.ALPHANUMERIC, length: n.length },
                      { data: n.data, mode: r.BYTE, length: n.length },
                    ])
                    break
                  case r.ALPHANUMERIC:
                    t.push([n, { data: n.data, mode: r.BYTE, length: n.length }])
                    break
                  case r.KANJI:
                    t.push([n, { data: n.data, mode: r.BYTE, length: u(n.data) }])
                    break
                  case r.BYTE:
                    t.push([{ data: n.data, mode: r.BYTE, length: u(n.data) }])
                }
              }
              return t
            })(h(e, c.isKanjiModeEnabled())),
            s,
          ),
          i = d.find_path(n.map, "start", "end"),
          a = []
        for (let e = 1; e < i.length - 1; e++) a.push(n.table[i[e]].node)
        return t.fromArray(
          a.reduce(function (e, t) {
            let s = e.length - 1 >= 0 ? e[e.length - 1] : null
            return (s && s.mode === t.mode ? (e[e.length - 1].data += t.data) : e.push(t), e)
          }, []),
        )
      }),
      (t.rawSplit = function (e) {
        return t.fromArray(h(e, c.isKanjiModeEnabled()))
      }))
  },
  YBfX(e, t) {
    let s,
      r = [
        0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258,
        1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706,
      ]
    ;((t.getSymbolSize = function (e) {
      if (!e) throw Error('"version" cannot be null or undefined')
      if (e < 1 || e > 40) throw Error('"version" should be in range from 1 to 40')
      return 4 * e + 17
    }),
      (t.getSymbolTotalCodewords = function (e) {
        return r[e]
      }),
      (t.getBCHDigit = function (e) {
        let t = 0
        for (; 0 !== e;) (t++, (e >>>= 1))
        return t
      }),
      (t.setToSJISFunction = function (e) {
        if ("function" != typeof e) throw Error('"toSJISFunc" is not a valid function.')
        s = e
      }),
      (t.isKanjiModeEnabled = function () {
        return void 0 !== s
      }),
      (t.toSJIS = function (e) {
        return s(e)
      }))
  },
  Y8xa(e, t) {
    t.isValid = function (e) {
      return !isNaN(e) && e >= 1 && e <= 40
    }
  },
  SIJL(e, t, s) {
    let r = s("YBfX"),
      n = s("lbSx"),
      i = s("Uv0t"),
      a = s("VFGm"),
      o = s("Y8xa"),
      l = r.getBCHDigit(7973)
    function c(e, t) {
      return a.getCharCountIndicator(e, t) + 4
    }
    ;((t.from = function (e, t) {
      return o.isValid(e) ? parseInt(e, 10) : t
    }),
      (t.getCapacity = function (e, t, s) {
        if (!o.isValid(e)) throw Error("Invalid QR Code version")
        void 0 === s && (s = a.BYTE)
        let i = (r.getSymbolTotalCodewords(e) - n.getTotalCodewordsCount(e, t)) * 8
        if (s === a.MIXED) return i
        let l = i - c(s, e)
        switch (s) {
          case a.NUMERIC:
            return Math.floor((l / 10) * 3)
          case a.ALPHANUMERIC:
            return Math.floor((l / 11) * 2)
          case a.KANJI:
            return Math.floor(l / 13)
          case a.BYTE:
          default:
            return Math.floor(l / 8)
        }
      }),
      (t.getBestVersionForData = function (e, s) {
        let r,
          n = i.from(s, i.M)
        if (Array.isArray(e)) {
          if (e.length > 1) {
            for (let s = 1; s <= 40; s++)
              if (
                (function (e, t) {
                  let s = 0
                  return (
                    e.forEach(function (e) {
                      let r = c(e.mode, t)
                      s += r + e.getBitsLength()
                    }),
                    s
                  )
                })(e, s) <= t.getCapacity(s, n, a.MIXED)
              )
                return s
            return
          }
          if (0 === e.length) return 1
          r = e[0]
        } else r = e
        return (function (e, s, r) {
          for (let n = 1; n <= 40; n++) if (s <= t.getCapacity(n, r, e)) return n
        })(r.mode, r.getLength(), n)
      }),
      (t.getEncodedBits = function (e) {
        if (!o.isValid(e) || e < 7) throw Error("Invalid QR Code version")
        let t = e << 12
        for (; r.getBCHDigit(t) - l >= 0;) t ^= 7973 << (r.getBCHDigit(t) - l)
        return (e << 12) | t
      }))
  },
  g2wZ(e, t, s) {
    let r = s("hidh")
    ;((t.render = function (e, t, s) {
      var n
      let i = s,
        a = t
      ;(void 0 !== i || (t && t.getContext) || ((i = t), (t = void 0)),
        t ||
          (a = (function () {
            try {
              return document.createElement("canvas")
            } catch (e) {
              throw Error("You need to specify a canvas element")
            }
          })()),
        (i = r.getOptions(i)))
      let o = r.getImageWidth(e.modules.size, i),
        l = a.getContext("2d"),
        c = l.createImageData(o, o)
      return (
        r.qrToImageData(c.data, e, i),
        (n = a),
        l.clearRect(0, 0, n.width, n.height),
        n.style || (n.style = {}),
        (n.height = o),
        (n.width = o),
        (n.style.height = o + "px"),
        (n.style.width = o + "px"),
        l.putImageData(c, 0, 0),
        a
      )
    }),
      (t.renderToDataURL = function (e, s, r) {
        let n = r
        ;(void 0 !== n || (s && s.getContext) || ((n = s), (s = void 0)), n || (n = {}))
        let i = t.render(e, s, n),
          a = n.type || "image/png",
          o = n.rendererOpts || {}
        return i.toDataURL(a, o.quality)
      }))
  },
  du2n(e, t, s) {
    let r = s("hidh")
    function n(e, t) {
      let s = e.a / 255,
        r = t + '="' + e.hex + '"'
      return s < 1 ? r + " " + t + '-opacity="' + s.toFixed(2).slice(1) + '"' : r
    }
    function i(e, t, s) {
      let r = e + t
      return (void 0 !== s && (r += " " + s), r)
    }
    t.render = function (e, t, s) {
      let a = r.getOptions(t),
        o = e.modules.size,
        l = e.modules.data,
        c = o + 2 * a.margin,
        d = a.color.light.a ? "<path " + n(a.color.light, "fill") + ' d="M0 0h' + c + "v" + c + 'H0z"/>' : "",
        u =
          "<path " +
          n(a.color.dark, "stroke") +
          ' d="' +
          (function (e, t, s) {
            let r = "",
              n = 0,
              a = !1,
              o = 0
            for (let l = 0; l < e.length; l++) {
              let c = Math.floor(l % t),
                d = Math.floor(l / t)
              ;(c || a || (a = !0),
                e[l]
                  ? (o++,
                    (l > 0 && c > 0 && e[l - 1]) ||
                      ((r += a ? i("M", c + s, 0.5 + d + s) : i("m", n, 0)), (n = 0), (a = !1)),
                    (c + 1 < t && e[l + 1]) || ((r += i("h", o)), (o = 0)))
                  : n++)
            }
            return r
          })(l, o, a.margin) +
          '"/>',
        f =
          '<svg xmlns="http://www.w3.org/2000/svg" ' +
          (a.width ? 'width="' + a.width + '" height="' + a.width + '" ' : "") +
          ('viewBox="0 0 ' + c + " ") +
          c +
          '" shape-rendering="crispEdges">' +
          d +
          u +
          "</svg>\n"
      return ("function" == typeof s && s(null, f), f)
    }
  },
  hidh(e, t) {
    function s(e) {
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
      let s = parseInt(t.join(""), 16)
      return {
        r: (s >> 24) & 255,
        g: (s >> 16) & 255,
        b: (s >> 8) & 255,
        a: 255 & s,
        hex: "#" + t.slice(0, 6).join(""),
      }
    }
    ;((t.getOptions = function (e) {
      ;(e || (e = {}), e.color || (e.color = {}))
      let t = void 0 === e.margin || null === e.margin || e.margin < 0 ? 4 : e.margin,
        r = e.width && e.width >= 21 ? e.width : void 0,
        n = e.scale || 4
      return {
        width: r,
        scale: r ? 4 : n,
        margin: t,
        color: { dark: s(e.color.dark || "#000000ff"), light: s(e.color.light || "#ffffffff") },
        type: e.type,
        rendererOpts: e.rendererOpts || {},
      }
    }),
      (t.getScale = function (e, t) {
        return t.width && t.width >= e + 2 * t.margin ? t.width / (e + 2 * t.margin) : t.scale
      }),
      (t.getImageWidth = function (e, s) {
        let r = t.getScale(e, s)
        return Math.floor((e + 2 * s.margin) * r)
      }),
      (t.qrToImageData = function (e, s, r) {
        let n = s.modules.size,
          i = s.modules.data,
          a = t.getScale(n, r),
          o = Math.floor((n + 2 * r.margin) * a),
          l = r.margin * a,
          c = [r.color.light, r.color.dark]
        for (let t = 0; t < o; t++)
          for (let s = 0; s < o; s++) {
            let d = (t * o + s) * 4,
              u = r.color.light
            ;(t >= l &&
              s >= l &&
              t < o - l &&
              s < o - l &&
              (u = c[+!!i[Math.floor((t - l) / a) * n + Math.floor((s - l) / a)]]),
              (e[d++] = u.r),
              (e[d++] = u.g),
              (e[d++] = u.b),
              (e[d] = u.a))
          }
      }))
  },
  ruIy(e, t, s) {
    var r = s("alUj"),
      n = s("Uokk"),
      i = s("GXyz")
    let a = {
      title: (0, r.jsx)(n.A, { ...i.D.logoutTitle }),
      description: (0, r.jsx)(n.A, { ...i.D.logoutDescription }),
      confirmLabel: (0, r.jsx)(n.A, { ...i.D.logOut }),
    }
    function o({ children: e, color: t, disabled: s, loading: n, onClick: i, type: a }) {
      return (0, r.jsx)("button", {
        type: a,
        "data-color": t,
        disabled: s,
        "aria-busy": n || void 0,
        onClick: i,
        children: e,
      })
    }
    s.d(
      t,
      {},
      {
        Qr: a,
        Xw: function ({
          Button: e = o,
          cancelLabel: t,
          confirmLabel: s,
          confirmColor: a,
          informational: l,
          isPending: c,
          onClose: d,
        }) {
          let u = (0, r.jsx)(
            e,
            { type: "submit", color: a ?? (l ? "primary" : "danger"), loading: c, disabled: c, children: s },
            "confirm",
          )
          return l
            ? [u]
            : [
                (0, r.jsx)(
                  e,
                  {
                    type: "button",
                    color: "secondary",
                    disabled: c,
                    onClick: d,
                    children: t ?? (0, r.jsx)(n.A, { ...i.D.cancel }),
                  },
                  "cancel",
                ),
                u,
              ]
        },
        lq: function ({ Button: e = o, children: t, disabled: s, onClick: n }) {
          return (0, r.jsx)(e, {
            type: "button",
            color: "secondary",
            size: "toolbar",
            disabled: s,
            onClick: n,
            children: t,
          })
        },
      },
    )
  },
  GXyz(e, t, s) {
    let r = (0, s("H5Qk").YK)({
      separator: {
        id: "codex.ui.bulletSeparator",
        defaultMessage: "\xb7",
        description: "Middle dot separator used between inline items",
      },
      loginTime: {
        id: "settings.chatGpt.security.sessions.loginTime",
        defaultMessage: "{timestamp, date, medium} at {timestamp, time, short}",
        description:
          "Last sign-in date and time within a device's details. Timestamp is epoch milliseconds; use the viewer's locale and timezone.",
      },
      lastSeen: {
        id: "settings.chatGpt.security.sessions.lastSeen",
        defaultMessage: "Last seen {timestamp, date, medium} at {timestamp, time, short}",
        description:
          "Optional date and time on a signed-out trusted device row in ChatGPT Active sessions settings. Timestamp is when the device registry last recorded seeing the device, not its exact logout time.",
      },
      unknownDevice: {
        id: "settings.chatGpt.security.sessions.unknownDevice",
        defaultMessage: "Unknown device",
        description:
          "Short device-name placeholder in ChatGPT Active sessions settings when no device name or model is available. Shown beneath the application title beside the operating system.",
      },
      unknownOS: {
        id: "settings.chatGpt.security.sessions.unknownOS",
        defaultMessage: "Unknown OS",
        description:
          "Short operating-system placeholder in ChatGPT Active sessions settings when the operating system is unavailable. Shown beside the device name beneath the application title. OS means operating system.",
      },
      unavailable: {
        id: "settings.chatGpt.security.sessions.unavailable",
        defaultMessage: "Session status unavailable",
        description:
          "Status shown when a device does not have an individually revocable session in Active sessions settings.",
      },
      siteNameUnavailable: {
        id: "settings.chatGpt.security.sessions.site.nameUnavailable",
        defaultMessage: "Site name unavailable",
        description:
          "Fallback heading for a Site session in ChatGPT Active sessions settings when its name is missing. A Site is a website built with ChatGPT. Helps the account owner identify access to their account; does not indicate that the Site is unsafe. Short label, no placeholders.",
      },
      siteDisclosureLabel: {
        id: "settings.chatGpt.security.sessions.site.disclosureLabel",
        defaultMessage: "ChatGPT Sites",
        description:
          "Short disclosure label for the sites signed in on one device in ChatGPT Active sessions. Selecting it expands or collapses the site list. ChatGPT Sites is the product name.",
      },
      siteCount: {
        id: "settings.chatGpt.security.sessions.site.count",
        defaultMessage: "{count, plural, one {# site} other {# sites}}",
        description:
          "Short badge beside the ChatGPT Sites disclosure in Active sessions settings. The count is the number of websites built with ChatGPT that the account is signed in to on this device.",
      },
      unknownApp: {
        id: "settings.chatGpt.security.sessions.unknownApp",
        defaultMessage: "Unknown app",
        description:
          "Short app-name placeholder in ChatGPT Active sessions settings when no application name is available. Shown as the session row title above the device and operating-system details.",
      },
      current: {
        id: "settings.chatGpt.security.sessions.current",
        defaultMessage: "Current session",
        description: "Badge identifying the device the user is currently using in Active sessions settings.",
      },
      signedOut: {
        id: "settings.chatGpt.security.sessions.signedOut",
        defaultMessage: "Signed out",
        description:
          "Badge identifying a remembered trusted device with no active session in ChatGPT Active sessions settings. It is informational, not an alert about unauthorized access.",
      },
      trusted: {
        id: "settings.chatGpt.security.sessions.trusted",
        defaultMessage: "Trusted device",
        description: "Badge identifying a trusted authentication device in Active sessions settings.",
      },
      logOut: {
        id: "settings.chatGpt.security.sessions.logOut",
        defaultMessage: "Log out",
        description: "Button opening a confirmation to end one device's session in Active sessions settings.",
      },
      logoutTitle: {
        id: "settings.chatGpt.security.sessions.logoutTitle",
        defaultMessage: "Log out?",
        description: "Confirmation title before ending one non-current ChatGPT session.",
      },
      logoutDescription: {
        id: "settings.chatGpt.security.sessions.logoutDescription",
        defaultMessage:
          "This will immediately log out from your account. You\u2019ll need to log in again to access your account on that device.",
        description: "Warning before ending one device's account session, requiring that device to sign in again.",
      },
      cancel: {
        id: "settings.chatGpt.security.cancel",
        defaultMessage: "Cancel",
        description:
          "Dismisses an account security confirmation without changing authentication, devices, or app access.",
      },
      logoutEffects: {
        id: "accountSecurity.card.logoutEffects",
        defaultMessage: "This can also sign out apps using this session and remove linked device trust.",
        description:
          "Warning in the Account Security card before ending a remote session. Some associated apps may be signed out, and an associated trusted device may lose its trusted status.",
      },
      logoutRevoked: {
        id: "accountSecurity.card.logoutRevoked",
        defaultMessage: "The selected session was logged out.",
        description: "Confirmation in the Account Security card after the server acknowledges remote logout.",
      },
      logoutMissing: {
        id: "accountSecurity.card.logoutMissing",
        defaultMessage: "This session is no longer active. Ask for a fresh list or open Settings to check.",
        description: "The selected session did not appear in the latest list when the user confirmed logout.",
      },
      logoutUnavailable: {
        id: "accountSecurity.card.logoutUnavailable",
        defaultMessage: "Logout is unavailable for this session. Ask for a fresh list or open Settings to check.",
        description: "The server rejected a remote logout in the Account Security card.",
      },
      logoutUnknown: {
        id: "accountSecurity.card.logoutUnknown",
        defaultMessage: "Logout was not confirmed. Ask for a fresh list or open Settings to check.",
        description:
          "Shown after an uncertain remote logout response. The user needs to verify the result before trying again.",
      },
    })
    s.d(t, {}, { D: r })
  },
  EShr(e, t, s) {
    var r = s("alUj"),
      n = s("niyd"),
      i = s("JyQW"),
      a = s("on57"),
      o = s("AApV"),
      l = s("ygO2")
    let c = {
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
    function d(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    s.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            s,
            u,
            f,
            h,
            g,
            p,
            m,
            y,
            x,
            v,
            b,
            w,
            A,
            M,
            j = (0, n.c)(72),
            {
              options: C,
              selectedId: _,
              onHover: E,
              onSelect: S,
              size: T,
              className: k,
              buttonClassName: P,
              fullWidth: I,
              wrapLabels: N,
              uniform: B,
              selectedColor: G,
              unselectedColor: L,
              focusRing: R,
              variant: U,
              ariaLabel: z,
              ariaLabelledBy: F,
            } = e
          j[0] !== C ? ((t = void 0 === C ? [] : C), (j[0] = C), (j[1] = t)) : (t = j[1])
          let D = t,
            O = void 0 !== I && I,
            Y = void 0 !== N && N,
            q = void 0 === U ? "default" : U,
            K = (0, o.useRef)(null)
          j[2] !== _ ? ((s = (e) => e.id === _), (j[2] = _), (j[3] = s)) : (s = j[3])
          let H = D.findIndex(s)
          j[4] !== D.length || j[5] !== H
            ? ((u =
                -1 === H
                  ? void 0
                  : {
                      "--segmented-form-indicator-width": `${100 / D.length}%`,
                      "--segmented-form-indicator-offset": `${100 * H}%`,
                    }),
              (j[4] = D.length),
              (j[5] = H),
              (j[6] = u))
            : (u = j[6])
          let V = u,
            {
              track: $,
              button: J,
              defaultSize: W,
              fixedSize: Q,
              radius: X,
              selected: Z,
              unselected: ee,
              ring: et,
            } = c[q],
            es = void 0 === X ? "default" : X,
            er = void 0 === Z ? (void 0 === G ? "segmentedSelected" : G) : Z,
            en = void 0 === ee ? (void 0 === L ? "ghost" : L) : ee,
            ei = void 0 === et ? "inset" : et,
            ea = Q ?? T ?? (void 0 === W ? "default" : W),
            eo = B ?? ("icon" === ea && D.length > 2)
          if (
            (j[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = () => {
                  let e = K.current
                  if (null == e) return
                  let t = () => {
                    let t = e.querySelector('button[aria-pressed="true"], a[aria-current="page"]')
                    if (null == t) return
                    let s = t.offsetLeft,
                      r = s + t.offsetWidth,
                      n = e.scrollLeft,
                      i = n + e.clientWidth
                    s < n ? (e.scrollLeft = s) : r > i && (e.scrollLeft = r - e.clientWidth)
                  }
                  if ("u" < typeof ResizeObserver) return void t()
                  let s = new ResizeObserver(t)
                  for (let t of (s.observe(e), e.querySelectorAll("button, a"))) s.observe(t)
                  return () => {
                    s.disconnect()
                  }
                }),
                (j[7] = f))
              : (f = j[7]),
            j[8] !== D || j[9] !== _ ? ((h = [D, _]), (j[8] = D), (j[9] = _), (j[10] = h)) : (h = j[10]),
            (0, o.useLayoutEffect)(f, h),
            j[11] !== z ||
              j[12] !== F ||
              j[13] !== ea ||
              j[14] !== k ||
              j[15] !== O ||
              j[16] !== V ||
              j[17] !== H ||
              j[18] !== $ ||
              j[19] !== q)
          ) {
            let e = "compact" === ea ? { padding: "p-0.5", inset: "inset-0.5" } : { padding: "p-1", inset: "inset-1" }
            ;((g = K),
              (p = (0, a.A)(
                "relative min-w-0 max-w-full items-center",
                "mode" === q
                  ? [O ? "grid w-full" : "inline-grid", $]
                  : [O ? "flex w-full" : "inline-flex", "hide-scrollbar overflow-x-auto overflow-y-hidden", $],
                "form" === q && e.padding,
                k,
              )),
              (m = "group"),
              (y = z),
              (x = F),
              (v = d),
              (b =
                "form" === q && -1 !== H
                  ? (0, r.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, a.A)("pointer-events-none absolute z-10 flex forced-colors:hidden", e.inset),
                      style: V,
                      children: (0, r.jsx)("span", {
                        className:
                          "h-full w-(--segmented-form-indicator-width) rounded-full bg-background-segmented-form-selected shadow-md motion-safe:transition-transform motion-safe:duration-basic motion-safe:ease-in-out ltr:translate-x-(--segmented-form-indicator-offset) rtl:-translate-x-(--segmented-form-indicator-offset) dark:shadow-lg-stronger dark:inset-shadow-2xs dark:inset-shadow-border",
                      }),
                    })
                  : null),
              (j[11] = z),
              (j[12] = F),
              (j[13] = ea),
              (j[14] = k),
              (j[15] = O),
              (j[16] = V),
              (j[17] = H),
              (j[18] = $),
              (j[19] = q),
              (j[20] = g),
              (j[21] = p),
              (j[22] = m),
              (j[23] = y),
              (j[24] = x),
              (j[25] = v),
              (j[26] = b))
          } else ((g = j[20]), (p = j[21]), (m = j[22]), (y = j[23]), (x = j[24]), (v = j[25]), (b = j[26]))
          if (
            (j[27] !== q
              ? ((w =
                  "mode" === q
                    ? (0, r.jsx)("span", {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-x-px top-1/2 z-0 h-8.5 -translate-y-1/2 rounded-full bg-background-mode-toggle-track",
                      })
                    : null),
                (j[27] = q),
                (j[28] = w))
              : (w = j[28]),
            j[29] !== P ||
              j[30] !== J ||
              j[31] !== ea ||
              j[32] !== R ||
              j[33] !== O ||
              j[34] !== E ||
              j[35] !== S ||
              j[36] !== D ||
              j[37] !== es ||
              j[38] !== ei ||
              j[39] !== er ||
              j[40] !== _ ||
              j[41] !== eo ||
              j[42] !== en ||
              j[43] !== q ||
              j[44] !== Y)
          ) {
            let e
            ;(j[46] !== P ||
            j[47] !== J ||
            j[48] !== ea ||
            j[49] !== R ||
            j[50] !== O ||
            j[51] !== E ||
            j[52] !== S ||
            j[53] !== es ||
            j[54] !== ei ||
            j[55] !== er ||
            j[56] !== _ ||
            j[57] !== eo ||
            j[58] !== en ||
            j[59] !== q ||
            j[60] !== Y
              ? ((e = (e) => {
                  let t = e.id === _,
                    s = e.disabled ?? !1,
                    { id: n, label: o, ariaLabel: c, tooltipContent: d, disabled: u, ...f } = e,
                    h = t
                      ? {
                          color: er,
                          className:
                            "border-mode-toggle-selected bg-background-mode-toggle-selected text-mode-toggle-primary shadow-mode-toggle-selected",
                          current: "page",
                        }
                      : {
                          color: en,
                          className:
                            "border-transparent text-mode-toggle-inactive hover:text-mode-toggle-primary focus-visible:text-mode-toggle-primary",
                        },
                    g = {
                      unstyled: "mode" === q,
                      color: h.color,
                      focusRing: R ?? ei,
                      size: ea,
                      radius: es,
                      onPointerEnter: null == E || s ? void 0 : () => E(n),
                      uniform: eo,
                      "aria-label": c,
                      disabled: s,
                      className: (0, a.A)(
                        O ? "flex-1 justify-center" : "shrink-0",
                        Y && "self-stretch py-2",
                        J,
                        "mode" === q && [
                          "relative z-10 h-full min-w-0 justify-center rounded-full border px-10 text-sm font-medium @max-lg/header-center-actions:px-2.5",
                          h.className,
                        ],
                        P,
                      ),
                      children:
                        "form" === q || Y
                          ? (0, r.jsx)("span", {
                              className: (0, a.A)({
                                "relative z-20": "form" === q,
                                "min-w-0 wrap-anywhere whitespace-normal": Y,
                              }),
                              children: o,
                            })
                          : o,
                    },
                    p =
                      null != f.to
                        ? (0, r.jsx)(l.z, { ...f, ...g, "aria-current": h.current }, n)
                        : (0, r.jsx)(l.$, { ...g, onClick: () => S?.(n), "aria-pressed": t }, n)
                  return d ? (0, r.jsx)(i.m, { content: d, children: p }, n) : p
                }),
                (j[46] = P),
                (j[47] = J),
                (j[48] = ea),
                (j[49] = R),
                (j[50] = O),
                (j[51] = E),
                (j[52] = S),
                (j[53] = es),
                (j[54] = ei),
                (j[55] = er),
                (j[56] = _),
                (j[57] = eo),
                (j[58] = en),
                (j[59] = q),
                (j[60] = Y),
                (j[61] = e))
              : (e = j[61]),
              (A = D.map(e)),
              (j[29] = P),
              (j[30] = J),
              (j[31] = ea),
              (j[32] = R),
              (j[33] = O),
              (j[34] = E),
              (j[35] = S),
              (j[36] = D),
              (j[37] = es),
              (j[38] = ei),
              (j[39] = er),
              (j[40] = _),
              (j[41] = eo),
              (j[42] = en),
              (j[43] = q),
              (j[44] = Y),
              (j[45] = A))
          } else A = j[45]
          return (
            j[62] !== g ||
            j[63] !== p ||
            j[64] !== m ||
            j[65] !== y ||
            j[66] !== x ||
            j[67] !== v ||
            j[68] !== b ||
            j[69] !== w ||
            j[70] !== A
              ? ((M = (0, r.jsxs)("div", {
                  ref: g,
                  className: p,
                  role: m,
                  "aria-label": y,
                  "aria-labelledby": x,
                  onWheel: v,
                  children: [b, w, A],
                })),
                (j[62] = g),
                (j[63] = p),
                (j[64] = m),
                (j[65] = y),
                (j[66] = x),
                (j[67] = v),
                (j[68] = b),
                (j[69] = w),
                (j[70] = A),
                (j[71] = M))
              : (M = j[71]),
            M
          )
        },
      },
    )
  },
  CaJA(e, t, s) {
    let r = new Set((0, s("jOwC").X)())
    s.d(
      t,
      {},
      {
        Q: function (...e) {
          return [...new Set(e.flat())].filter((e) => "string" == typeof e && r.has(e))
        },
      },
    )
  },
  mp9y(e, t, s) {
    s.d(t, { M: () => K, J: () => $ })
    var r = s("alUj"),
      n = s("niyd"),
      i = s("MVHH"),
      a = s("V6y6"),
      o = s("Qj3r"),
      l = s("wBBm"),
      c = s("pmIL"),
      d = s("fo2r"),
      u = s("rFhZ"),
      f = s("AApV"),
      h = s("Uokk"),
      g = s("VsZQ"),
      p = s("To5n"),
      m = s("ASxG"),
      y = s("h6fL"),
      x = s("ygO2"),
      v = s("uuN8"),
      b = s("fUne"),
      w = s("mUDD"),
      A = s("zLIa"),
      M = s("yGJW"),
      j = s("OWtl"),
      C = s("hZax"),
      _ = s("sMz9"),
      E = s("eShZ"),
      S = s("CaJA"),
      T = s("klbZ"),
      k = s("FBm3")
    s("ylgz")
    var P = s("H5Qk"),
      I = s("ZtSy"),
      N = s("EShr")
    let B = (0, P.YK)({
        intro: {
          id: "settings.chatGpt.security.guidedTotp.intro.title",
          defaultMessage: "Set up an authenticator app",
        },
        pair: { id: "settings.chatGpt.security.guidedTotp.pair.title", defaultMessage: "Add your account to the app" },
        verify: { id: "settings.chatGpt.security.guidedTotp.verify.title", defaultMessage: "Enter the code" },
        success: {
          id: "settings.chatGpt.security.guidedTotp.success.title",
          defaultMessage: "Authenticator app added",
        },
      }),
      G = (0, P.YK)({
        intro: {
          id: "settings.chatGpt.security.guidedTotp.intro.description",
          defaultMessage:
            "You\u2019ll need an authenticator app or a password manager that generates verification codes. Use one you already have, or download one of these:",
        },
        pair: {
          id: "settings.chatGpt.security.guidedTotp.pair.description",
          defaultMessage: "Copy and paste the setup key into your authenticator app, or scan the QR code with the app",
        },
        verify: {
          id: "settings.chatGpt.security.guidedTotp.verify.description",
          defaultMessage: "Enter the 6-digit code shown in your authenticator app to finish setup",
        },
        success: {
          id: "settings.chatGpt.security.guidedTotp.success.description",
          defaultMessage:
            "Keep your authenticator app secure. If you lose access to it, you may not be able to log in.",
        },
      }),
      L = [
        {
          name: (0, P.zR)({ id: "settings.chatGpt.security.guidedTotp.apple", defaultMessage: "Apple Passwords" }),
          logo: "apple-passwords.png",
          url: "https://support.apple.com/120758",
        },
        {
          name: (0, P.zR)({
            id: "settings.chatGpt.security.guidedTotp.google",
            defaultMessage: "Google Authenticator",
          }),
          logo: "google-authenticator.png",
          url: "https://support.google.com/accounts/answer/1066447",
        },
        {
          name: (0, P.zR)({
            id: "settings.chatGpt.security.guidedTotp.microsoft",
            defaultMessage: "Microsoft Authenticator",
          }),
          logo: "microsoft-authenticator.png",
          url: "https://www.microsoft.com/security/mobile-authenticator-app",
        },
      ]
    function R(e) {
      let t,
        s,
        i,
        a,
        o,
        l,
        c,
        d,
        u,
        p,
        m,
        y,
        M,
        j,
        C,
        E = (0, n.c)(51),
        {
          step: S,
          setupKey: T,
          pairingContent: k,
          code: P,
          onChangeCode: I,
          pending: R,
          error: z,
          onClose: D,
          onContinue: O,
        } = e,
        Y = (0, g.A)(),
        [q, K] = (0, f.useState)(F),
        H = (0, f.useRef)(null),
        V = (0, f.useId)()
      ;(E[0] !== S
        ? ((t = () => {
            "verify" !== S && H.current?.focus()
          }),
          (s = [S]),
          (E[0] = S),
          (E[1] = t),
          (E[2] = s))
        : ((t = E[1]), (s = E[2])),
        (0, f.useEffect)(t, s),
        E[3] !== P || E[4] !== R || E[5] !== T || E[6] !== S
          ? ((i = R || ("pair" === S && !T) || ("verify" === S && !/^\d{6}$/.test(P))),
            (E[3] = P),
            (E[4] = R),
            (E[5] = T),
            (E[6] = S),
            (E[7] = i))
          : (i = E[7]))
      let $ = i
      ;(E[8] !== D || E[9] !== R
        ? ((a = (e) => {
            e || R || D()
          }),
          (E[8] = D),
          (E[9] = R),
          (E[10] = a))
        : (a = E[10]),
        E[11] !== $ || E[12] !== O
          ? ((o = (e) => {
              ;(e.preventDefault(), $ || O())
            }),
            (E[11] = $),
            (E[12] = O),
            (E[13] = o))
          : (o = E[13]))
      let J = B[S]
      E[14] !== J
        ? ((l = (0, r.jsx)(b.L3, {
            asChild: !0,
            children: (0, r.jsx)("h2", {
              ref: H,
              tabIndex: -1,
              className: "pe-6 text-lg leading-6.5 font-semibold focus:outline-none",
              children: (0, r.jsx)(h.A, { ...J }),
            }),
          })),
          (E[14] = J),
          (E[15] = l))
        : (l = E[15])
      let W = G[S]
      return (
        E[16] !== W
          ? ((c = (0, r.jsx)(b.rr, { className: "text-sm text-secondary", children: (0, r.jsx)(h.A, { ...W }) })),
            (E[16] = W),
            (E[17] = c))
          : (c = E[17]),
        E[18] !== l || E[19] !== c
          ? ((d = (0, r.jsxs)("div", { className: "flex flex-col gap-2", children: [l, c] })),
            (E[18] = l),
            (E[19] = c),
            (E[20] = d))
          : (d = E[20]),
        E[21] !== S
          ? ((u = "intro" === S ? (0, r.jsx)("ul", { className: "flex flex-col gap-4", children: L.map(U) }) : null),
            (E[21] = S),
            (E[22] = u))
          : (u = E[22]),
        E[23] !== Y || E[24] !== q || E[25] !== k || E[26] !== T || E[27] !== S
          ? ((p =
              "pair" === S
                ? (0, r.jsxs)("div", {
                    className: "flex flex-col gap-6",
                    "data-dd-privacy": "hidden",
                    children: [
                      (0, r.jsx)(N.T, {
                        fullWidth: !0,
                        variant: "form",
                        selectedId: q,
                        onSelect: K,
                        ariaLabel: Y.formatMessage({
                          id: "settings.chatGpt.security.guidedTotp.pair.method",
                          defaultMessage: "Setup method",
                        }),
                        options: [
                          {
                            id: "key",
                            label: (0, r.jsx)(h.A, {
                              id: "settings.chatGpt.security.guidedTotp.pair.key",
                              defaultMessage: "Key",
                            }),
                          },
                          {
                            id: "qr",
                            label: (0, r.jsx)(h.A, {
                              id: "settings.chatGpt.security.guidedTotp.pair.qr",
                              defaultMessage: "QR code",
                            }),
                          },
                        ],
                      }),
                      "key" === q && T
                        ? (0, r.jsxs)("div", {
                            className: "flex items-center justify-between gap-3 rounded-xl bg-primary-soft p-4",
                            children: [
                              (0, r.jsx)("span", {
                                className: "min-w-0 text-base break-all select-text",
                                dir: "ltr",
                                children: T,
                              }),
                              (0, r.jsx)(v.i, {
                                buttonText: !0,
                                showIcon: !1,
                                variant: "primaryAction",
                                className: "min-w-18 justify-center rounded-full",
                                ariaLabel: Y.formatMessage({
                                  id: "settings.chatGpt.security.guidedTotp.pair.copy",
                                  defaultMessage: "Copy setup key",
                                }),
                                onCopy: (e) => (0, _.lW)(T, e),
                              }),
                            ],
                          })
                        : k,
                    ],
                  })
                : null),
            (E[23] = Y),
            (E[24] = q),
            (E[25] = k),
            (E[26] = T),
            (E[27] = S),
            (E[28] = p))
          : (p = E[28]),
        E[29] !== P || E[30] !== z || E[31] !== V || E[32] !== I || E[33] !== R || E[34] !== S
          ? ((m =
              "verify" === S
                ? (0, r.jsxs)("div", {
                    className: "flex flex-col gap-2",
                    "data-dd-privacy": "hidden",
                    children: [
                      (0, r.jsxs)("label", {
                        className: "flex flex-col gap-2 text-sm",
                        children: [
                          (0, r.jsx)(h.A, {
                            id: "settings.chatGpt.security.guidedTotp.verify.code",
                            defaultMessage: "Code",
                          }),
                          (0, r.jsx)(A.pd, {
                            variant: "onboarding",
                            name: "verification-code",
                            autoFocus: !0,
                            inputMode: "numeric",
                            autoComplete: "one-time-code",
                            pattern: "[0-9]{6}",
                            maxLength: 6,
                            placeholder: "000000",
                            required: !0,
                            disabled: R,
                            value: P,
                            onChange: (e) => I(e.target.value.replace(/\D/g, "")),
                            "aria-invalid": null != z || void 0,
                            "aria-describedby": z ? V : void 0,
                          }),
                        ],
                      }),
                      z
                        ? (0, r.jsx)("div", { id: V, role: "alert", className: "text-sm text-danger", children: z })
                        : null,
                    ],
                  })
                : null),
            (E[29] = P),
            (E[30] = z),
            (E[31] = V),
            (E[32] = I),
            (E[33] = R),
            (E[34] = S),
            (E[35] = m))
          : (m = E[35]),
        E[36] !== S
          ? ((y =
              "success" === S
                ? (0, r.jsx)(h.A, { id: "settings.chatGpt.security.guidedTotp.done", defaultMessage: "Done" })
                : (0, r.jsx)(h.A, { id: "settings.chatGpt.security.guidedTotp.continue", defaultMessage: "Continue" })),
            (E[36] = S),
            (E[37] = y))
          : (y = E[37]),
        E[38] !== $ || E[39] !== y
          ? ((M = (0, r.jsx)(w.Es, {
              children: (0, r.jsx)(x.$, {
                type: "submit",
                color: "primary",
                size: "dialogAction",
                className: "min-h-10.5",
                radius: "full",
                disabled: $,
                children: y,
              }),
            })),
            (E[38] = $),
            (E[39] = y),
            (E[40] = M))
          : (M = E[40]),
        E[41] !== d || E[42] !== u || E[43] !== p || E[44] !== m || E[45] !== M || E[46] !== o
          ? ((j = (0, r.jsxs)(w.R4, {
              as: "form",
              variant: "chatgpt",
              size: "viewport",
              className: "gap-6 p-6",
              onSubmit: o,
              children: [d, u, p, m, M],
            })),
            (E[41] = d),
            (E[42] = u),
            (E[43] = p),
            (E[44] = m),
            (E[45] = M),
            (E[46] = o),
            (E[47] = j))
          : (j = E[47]),
        E[48] !== j || E[49] !== a
          ? ((C = (0, r.jsx)(b.lG, { open: !0, size: "feature", variant: "form", onOpenChange: a, children: j })),
            (E[48] = j),
            (E[49] = a),
            (E[50] = C))
          : (C = E[50]),
        C
      )
    }
    function U(e) {
      return (0, r.jsx)(
        "li",
        {
          children: (0, r.jsxs)(I.G, {
            href: e.url,
            initiator: "open_in_browser_bridge",
            openTarget: "external-browser",
            isBrowserEnabled: !1,
            appearance: "inherit",
            underline: "hover",
            className: "flex w-fit items-center gap-3 text-sm font-medium",
            children: [
              (0, r.jsx)("img", {
                src: `https://auth-cdn.oaistatic.com/static/3p/logos/${e.logo}`,
                alt: "",
                className: "size-9 shrink-0 rounded-lg",
                onError: z,
              }),
              (0, r.jsx)(h.A, { ...e.name }),
            ],
          }),
        },
        e.url,
      )
    }
    function z(e) {
      e.currentTarget.hidden = !0
    }
    function F() {
      return "qr"
    }
    var D = s("vysM"),
      O = s("LLN1")
    let Y = m.Ikc({ session_id: m.YjP().min(1), factor: m.Ikc({ id: m.YjP().min(1) }) }),
      q = {
        totp: (0, r.jsx)(h.A, {
          id: "settings.chatGpt.security.mfa.totpTitle",
          defaultMessage: "Connect your authenticator app",
        }),
        sms: (0, r.jsx)(h.A, { id: "settings.chatGpt.security.mfa.smsTitle", defaultMessage: "Add your phone number" }),
        push_auth: (0, r.jsx)(h.A, {
          id: "settings.chatGpt.security.mfa.pushTitle",
          defaultMessage: "Enable push notifications",
        }),
      }
    function K(e) {
      let t,
        s,
        u,
        m,
        E,
        P,
        I,
        N,
        B,
        G,
        L,
        U,
        z,
        F,
        K,
        $,
        W,
        Q,
        X,
        Z,
        ee,
        et,
        es,
        er,
        en,
        ei,
        ea,
        eo,
        el,
        ec,
        ed,
        eu,
        ef,
        eh,
        eg = (0, n.c)(157),
        { accountId: ep, factor: em, email: ey, onClose: ex, onActivated: ev } = e,
        eb = (0, d.gh)(j.u),
        ew = (0, g.A)(),
        [eA] = (0, p.ok)()
      eA.get("mfa_source")
      let eM = "settings"
      eg[0] !== ew
        ? ((t = ew.formatMessage({ id: "settings.chatGpt.security.mfa.copyCode", defaultMessage: "Copy code" })),
          (eg[0] = ew),
          (eg[1] = t))
        : (t = eg[1])
      let ej = t,
        eC = (0, a.jE)(),
        { userId: e_ } = (0, y.As)(),
        eE = (0, C.AS)()
      eg[2] !== em || eg[3] !== eE || eg[4] !== e_
        ? ((s = () => {
            if ("totp" !== em || null == e_) return null
            try {
              if (eE.getContext().user?.userID !== e_) return null
              let e = (0, C.XM)(eE, "3720919518")
              return { client: eE, userId: e_, layer: e, guided: !0 === e.__value.enabled }
            } catch {
              return null
            }
          }),
          (eg[2] = em),
          (eg[3] = eE),
          (eg[4] = e_),
          (eg[5] = s))
        : (s = eg[5])
      let [eS] = (0, f.useState)(s),
        eT = eS?.client === eE && eS.userId === e_ ? eS : null,
        [ek, eP] = (0, f.useState)("intro"),
        eI = (0, f.useRef)(!1),
        eN = (0, f.useRef)(!1)
      ;(eg[6] !== eT || eg[7] !== eb
        ? ((u = () => {
            if (null != eT && !eI.current) {
              eI.current = !0
              try {
                if (eT.client.getContext().user?.userID !== eT.userId) return
                ;(eT.layer.get("enabled", !1),
                  (0, M.yy)(eb, i.RN, { client: "CHATGPT_WEB_TOTP_ENROLLMENT_CLIENT_WEBVIEW" }))
              } catch {}
            }
          }),
          (m = [eT, eb]),
          (eg[6] = eT),
          (eg[7] = eb),
          (eg[8] = u),
          (eg[9] = m))
        : ((u = eg[8]), (m = eg[9])),
        (0, f.useEffect)(u, m))
      let [eB, eG] = (0, f.useState)(""),
        [eL, eR] = (0, f.useState)(""),
        [eU, ez] = (0, f.useState)(!1),
        [eF, eD] = (0, f.useState)(null),
        eO = (0, C.Fj)("3685705952"),
        eY = eO.get("sms", []),
        eq = eO.get("whatsapp", []),
        eK = (0, S.Q)(eY, eq),
        eH = (0, c.l)(eL),
        eV = eH?.country
      null != eV && eq.includes(eV) ? (E = "whatsapp") : null != eV && eY.includes(eV) && (E = "sms")
      let {
        data: e$,
        isError: eJ,
        refetch: eW,
      } = (0, o.I)({
        queryKey: ["chatgpt-security", ep, "totp-enrollment"],
        queryFn: (e) => {
          let { signal: t } = e
          return k.IN.safePost("/accounts/mfa/enroll", {
            additionalHeaders: { "ChatGPT-Account-ID": ep },
            requestBody: { factor_type: "totp", source: eM },
            signal: t,
          })
        },
        enabled: "totp" === em,
        retry: !1,
        staleTime: 1 / 0,
        gcTime: 0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      })
      eg[10] === Symbol.for("react.memo_cache_sentinel") ? ((P = (e) => eD(e)), (eg[10] = P)) : (P = eg[10])
      let eQ = (0, l.n)({
        mutationFn: async () => {
          if (!eH?.isValid() || null == E) return null
          let e = await k.IN.safePost("/accounts/mfa/enroll", {
            additionalHeaders: { "ChatGPT-Account-ID": ep },
            requestBody: { factor_type: "sms", phone_number: eH.number, phone_verification_channel: E, source: eM },
          })
          return Y.parse(e)
        },
        onSuccess: P,
      })
      ;(eg[11] !== ep || eg[12] !== eF
        ? ((I = async () => {
            null != eF &&
              (await k.IN.safePost("/accounts/mfa/user/sms/resend_otp_for_enrollment", {
                additionalHeaders: { "ChatGPT-Account-ID": ep },
                requestBody: { session_id: eF.session_id, factor_id: eF.factor.id },
              }))
          }),
          (eg[11] = ep),
          (eg[12] = eF),
          (eg[13] = I))
        : (I = eg[13]),
        eg[14] === Symbol.for("react.memo_cache_sentinel") ? ((N = () => eG("")), (eg[14] = N)) : (N = eg[14]),
        eg[15] !== I ? ((B = { mutationFn: I, onSuccess: N }), (eg[15] = I), (eg[16] = B)) : (B = eg[16]))
      let eX = (0, l.n)(B),
        eZ = (0, l.n)({
          mutationFn: async () => {
            if ("push_auth" === em)
              await k.IN.safePost("/accounts/mfa/enroll", {
                additionalHeaders: { "ChatGPT-Account-ID": ep },
                requestBody: { factor_type: em, source: eM },
              })
            else {
              let e = "totp" === em ? e$?.session_id : eF?.session_id
              if (null == e || !/^\d{6}$/.test(eB.trim())) return !1
              if (
                !(
                  await k.IN.safePost("/accounts/mfa/user/activate_enrollment", {
                    additionalHeaders: { "ChatGPT-Account-ID": ep },
                    requestBody: { factor_type: em, session_id: e, code: eB.trim(), source: eM },
                  })
                ).success
              )
                throw Error("MFA activation was not completed")
            }
            let e = eC.invalidateQueries({ queryKey: (0, k.dI)(ep).mfa.queryKey }),
              t = e_ ? eC.invalidateQueries({ queryKey: (0, D.m)(ep, e_).queryKey }).catch(H) : Promise.resolve()
            return (await Promise.all([e, t]), null)
          },
        }),
        e0 = eQ.isPending || eZ.isPending || eX.isPending,
        e1 = "sms" === em && null == eF,
        e2 = e$?.secret,
        e3 = null
      if (e1 && eQ.isError) {
        let e
        ;(eg[17] !== eQ.error ? ((e = V(eQ.error, "sms-send")), (eg[17] = eQ.error), (eg[18] = e)) : (e = eg[18]),
          (e3 = e))
      } else if ("sms" === em && eX.isError) {
        let e
        ;(eg[19] !== eX.error ? ((e = V(eX.error, "sms-send")), (eg[19] = eX.error), (eg[20] = e)) : (e = eg[20]),
          (e3 = e))
      } else if (eZ.isError) {
        let e, t
        ;((e = "sms" === em ? "sms-verify" : "totp" === em ? "totp-verify" : "push-enable"),
          eg[21] !== eZ.error || eg[22] !== e
            ? ((t = V(eZ.error, e)), (eg[21] = eZ.error), (eg[22] = e), (eg[23] = t))
            : (t = eg[23]),
          (e3 = t))
      }
      eg[24] !== ev || eg[25] !== ex || eg[26] !== eE
        ? ((G = function (e) {
            if (!1 !== e && void 0 !== e && !eN.current) {
              if (((eN.current = !0), null != ev)) return void ev()
              if (e?.recommended_factors.includes("sms") && (0, C.Ks)(eE, "618349193")) {
                let e = new URL(window.location.href)
                ;(e.searchParams.delete("view"),
                  e.searchParams.delete("action"),
                  e.searchParams.delete("factor"),
                  e.searchParams.delete("factor_id"),
                  e.searchParams.delete("action_attempt_id"),
                  e.searchParams.set("mfa_sms_enrollment", "true"),
                  e.searchParams.set("entry", "post-totp"),
                  window.location.replace(e.toString()))
                return
              }
              ex()
            }
          }),
          (eg[24] = ev),
          (eg[25] = ex),
          (eg[26] = eE),
          (eg[27] = G))
        : (G = eg[27])
      let e4 = G
      if (eT?.guided) {
        let e,
          t,
          s,
          n,
          i,
          a = e$?.session_id ? (e2 ?? void 0) : void 0
        eg[28] !== eZ.data || eg[29] !== e4 || eg[30] !== ex || eg[31] !== e0 || eg[32] !== ek
          ? ((e = () => {
              "success" === ek ? e4(eZ.data) : e0 || ex()
            }),
            (eg[28] = eZ.data),
            (eg[29] = e4),
            (eg[30] = ex),
            (eg[31] = e0),
            (eg[32] = ek),
            (eg[33] = e))
          : (e = eg[33])
        let o = e
        return (
          eg[34] !== ey || eg[35] !== eJ || eg[36] !== eW || eg[37] !== a || eg[38] !== e$
            ? ((t = a
                ? (0, r.jsx)("div", {
                    className: "flex justify-center rounded-xl bg-white p-4",
                    children: (0, r.jsx)(J, { secret: a, email: ey, large: !0 }),
                  })
                : (0, r.jsx)(O.mK, { isError: eJ || null != e$, onRetry: () => void eW() })),
              (eg[34] = ey),
              (eg[35] = eJ),
              (eg[36] = eW),
              (eg[37] = a),
              (eg[38] = e$),
              (eg[39] = t))
            : (t = eg[39]),
          eg[40] !== eZ
            ? ((s = (e) => {
                ;(eG(e), eZ.reset())
              }),
              (eg[40] = eZ),
              (eg[41] = s))
            : (s = eg[41]),
          eg[42] !== eZ || eg[43] !== o || eg[44] !== eB || eg[45] !== e0 || eg[46] !== a || eg[47] !== ek
            ? ((n = () => {
                switch (ek) {
                  case "intro":
                    eP("pair")
                    break
                  case "pair":
                    a && eP("verify")
                    break
                  case "verify":
                    !e0 &&
                      /^\d{6}$/.test(eB) &&
                      eZ.mutate(void 0, {
                        onSuccess: (e) => {
                          !1 !== e && (eG(""), eP("success"))
                        },
                      })
                    break
                  case "success":
                    o()
                }
              }),
              (eg[42] = eZ),
              (eg[43] = o),
              (eg[44] = eB),
              (eg[45] = e0),
              (eg[46] = a),
              (eg[47] = ek),
              (eg[48] = n))
            : (n = eg[48]),
          eg[49] !== o ||
          eg[50] !== eB ||
          eg[51] !== e3 ||
          eg[52] !== e0 ||
          eg[53] !== a ||
          eg[54] !== t ||
          eg[55] !== s ||
          eg[56] !== n ||
          eg[57] !== ek
            ? ((i = (0, r.jsx)(R, {
                step: ek,
                setupKey: a,
                pairingContent: t,
                code: eB,
                onChangeCode: s,
                pending: e0,
                error: e3,
                onClose: o,
                onContinue: n,
              })),
              (eg[49] = o),
              (eg[50] = eB),
              (eg[51] = e3),
              (eg[52] = e0),
              (eg[53] = a),
              (eg[54] = t),
              (eg[55] = s),
              (eg[56] = n),
              (eg[57] = ek),
              (eg[58] = i))
            : (i = eg[58]),
          i
        )
      }
      let e5 = b.lG
      eg[59] !== ex || eg[60] !== e0
        ? ((L = (e) => {
            e || e0 || ex()
          }),
          (eg[59] = ex),
          (eg[60] = e0),
          (eg[61] = L))
        : (L = eg[61])
      let e6 = w.R4
      ;(eg[62] !== eZ || eg[63] !== e4 || eg[64] !== e1 || eg[65] !== e0 || eg[66] !== eX || eg[67] !== eQ
        ? ((U = (e) => {
            ;(e.preventDefault(), e0 || (e1 ? eQ.mutate() : (eX.reset(), eZ.mutate(void 0, { onSuccess: e4 }))))
          }),
          (eg[62] = eZ),
          (eg[63] = e4),
          (eg[64] = e1),
          (eg[65] = e0),
          (eg[66] = eX),
          (eg[67] = eQ),
          (eg[68] = U))
        : (U = eg[68]),
        eg[69] !== em || eg[70] !== e1
          ? ((z =
              "sms" !== em || e1
                ? q[em]
                : (0, r.jsx)(h.A, {
                    id: "settings.chatGpt.security.mfa.smsCodeTitle",
                    defaultMessage: "Enter the code",
                  })),
            (eg[69] = em),
            (eg[70] = e1),
            (eg[71] = z))
          : (z = eg[71]),
        eg[72] !== z
          ? ((F = (0, r.jsx)(w.c7, { title: (0, r.jsx)(b.L3, { children: z }) })), (eg[72] = z), (eg[73] = F))
          : (F = eg[73]),
        eg[74] !== em
          ? ((K =
              "totp" === em
                ? (0, r.jsx)(b.rr, {
                    className: "text-sm text-secondary",
                    children: (0, r.jsx)(h.A, {
                      id: "settings.chatGpt.security.mfa.scanInstructions",
                      defaultMessage:
                        "Scan the QR code using your authenticator app, then enter the 6-digit code from the app",
                    }),
                  })
                : null),
            (eg[74] = em),
            (eg[75] = K))
          : (K = eg[75]),
        eg[76] !== F || eg[77] !== K
          ? (($ = (0, r.jsxs)(w.OO, { children: [F, K] })), (eg[76] = F), (eg[77] = K), (eg[78] = $))
          : ($ = eg[78]),
        eg[79] !== em || eg[80] !== eJ || eg[81] !== eW || eg[82] !== e2 || eg[83] !== e$
          ? ((W =
              "totp" === em && null == e2
                ? (0, r.jsx)(O.mK, { isError: eJ || null != e$, onRetry: () => void eW() })
                : null),
            (eg[79] = em),
            (eg[80] = eJ),
            (eg[81] = eW),
            (eg[82] = e2),
            (eg[83] = e$),
            (eg[84] = W))
          : (W = eg[84]),
        eg[85] !== ej || eg[86] !== ey || eg[87] !== em || eg[88] !== e2 || eg[89] !== eU
          ? ((Q =
              "totp" === em && null != e2
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      eU
                        ? (0, r.jsxs)("div", {
                            className: "flex flex-col items-center gap-3",
                            children: [
                              (0, r.jsx)("code", { className: "break-all select-text", children: e2 }),
                              (0, r.jsx)(v.i, { ariaLabel: ej, buttonText: ej, onCopy: (e) => (0, _.lW)(e2, e) }),
                            ],
                          })
                        : (0, r.jsx)(J, { secret: e2, email: ey }),
                      (0, r.jsx)(x.$, {
                        type: "button",
                        color: "ghost",
                        size: "toolbar",
                        onClick: () => ez(!eU),
                        children: eU
                          ? (0, r.jsx)(h.A, {
                              id: "settings.chatGpt.security.mfa.showQr",
                              defaultMessage: "Show QR code",
                            })
                          : (0, r.jsx)(h.A, {
                              id: "settings.chatGpt.security.mfa.showSecret",
                              defaultMessage: "Can\u2019t scan? Enter the code manually",
                            }),
                      }),
                    ],
                  })
                : null),
            (eg[85] = ej),
            (eg[86] = ey),
            (eg[87] = em),
            (eg[88] = e2),
            (eg[89] = eU),
            (eg[90] = Q))
          : (Q = eg[90]))
      let e8 = e1
        ? (0, r.jsxs)("div", {
            className: "flex flex-col gap-2 text-sm",
            children: [
              (0, r.jsx)("label", {
                htmlFor: "mfa-phone-number",
                children: (0, r.jsx)(h.A, {
                  id: "settings.chatGpt.security.mfa.phoneLabel",
                  defaultMessage: "Phone number",
                }),
              }),
              (0, r.jsx)(T.y, {
                id: "mfa-phone-number",
                name: "phone-number",
                autoComplete: "tel",
                required: !0,
                autoFocus: !0,
                value: eL,
                onChange: (e) => {
                  ;(eR(e), eQ.reset())
                },
                countries: eK,
                placeholder: ew.formatMessage({
                  id: "settings.chatGpt.security.mfa.phonePlaceholder.national",
                  defaultMessage: "Phone number",
                }),
                disabled: e0,
              }),
            ],
          })
        : null
      ;(eg[91] !== em
        ? ((X =
            "push_auth" === em
              ? (0, r.jsx)(b.rr, {
                  className: "text-sm text-secondary",
                  children: (0, r.jsx)(h.A, {
                    id: "settings.chatGpt.security.mfa.pushDescription",
                    defaultMessage: "Approve log-ins with a push sent to your trusted device",
                  }),
                })
              : null),
          (eg[91] = em),
          (eg[92] = X))
        : (X = eg[92]),
        eg[93] !== e1
          ? ((Z = e1
              ? (0, r.jsx)(b.rr, {
                  className: "text-sm text-secondary",
                  children: (0, r.jsx)(h.A, {
                    id: "settings.chatGpt.security.mfa.smsDescription",
                    defaultMessage: "Get 6-digit verification codes by SMS or WhatsApp based on your country code",
                  }),
                })
              : null),
            (eg[93] = e1),
            (eg[94] = Z))
          : (Z = eg[94]),
        eg[95] !== eZ || eg[96] !== eB || eg[97] !== em || eg[98] !== e1 || eg[99] !== e0 || eg[100] !== eX
          ? ((ee =
              e1 || "push_auth" === em
                ? null
                : (0, r.jsxs)("label", {
                    className: "flex flex-col gap-2 text-sm",
                    children: [
                      (0, r.jsx)(h.A, { id: "settings.chatGpt.security.mfa.code", defaultMessage: "6-digit code" }),
                      (0, r.jsx)(A.pd, {
                        name: "verification-code",
                        inputMode: "numeric",
                        autoComplete: "one-time-code",
                        pattern: "[0-9]{6}",
                        maxLength: 6,
                        required: !0,
                        value: eB,
                        onChange: (e) => {
                          ;(eG(e.target.value), eZ.reset(), eX.reset())
                        },
                        disabled: e0,
                      }),
                    ],
                  })),
            (eg[95] = eZ),
            (eg[96] = eB),
            (eg[97] = em),
            (eg[98] = e1),
            (eg[99] = e0),
            (eg[100] = eX),
            (eg[101] = ee))
          : (ee = eg[101]),
        eg[102] !== eZ ||
        eg[103] !== em ||
        eg[104] !== e0 ||
        eg[105] !== eL ||
        eg[106] !== eX ||
        eg[107] !== eQ ||
        eg[108] !== eF
          ? ((et =
              "sms" === em && null != eF
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(b.rr, {
                        className: "text-sm text-secondary",
                        children: (0, r.jsx)(h.A, {
                          id: "settings.chatGpt.security.mfa.smsSent",
                          defaultMessage: "Enter the 6-digit code we just sent to {phoneNumber}",
                          values: { phoneNumber: eL },
                        }),
                      }),
                      (0, r.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, r.jsx)(x.$, {
                            type: "button",
                            color: "secondary",
                            size: "toolbar",
                            disabled: e0,
                            onClick: () => {
                              ;(eZ.reset(), eX.mutate())
                            },
                            children: (0, r.jsx)(h.A, {
                              id: "settings.chatGpt.security.mfa.resend",
                              defaultMessage: "Resend code",
                            }),
                          }),
                          (0, r.jsx)(x.$, {
                            type: "button",
                            color: "ghost",
                            size: "toolbar",
                            disabled: e0,
                            onClick: () => {
                              ;(eD(null), eG(""), eZ.reset(), eQ.reset(), eX.reset())
                            },
                            children: (0, r.jsx)(h.A, {
                              id: "settings.chatGpt.security.mfa.editPhone",
                              defaultMessage: "Change phone number",
                            }),
                          }),
                        ],
                      }),
                      eX.isSuccess
                        ? (0, r.jsx)("p", {
                            role: "status",
                            className: "text-sm text-secondary",
                            children: (0, r.jsx)(h.A, {
                              id: "settings.chatGpt.security.mfa.resent",
                              defaultMessage: "We resent a code to your phone",
                            }),
                          })
                        : null,
                    ],
                  })
                : null),
            (eg[102] = eZ),
            (eg[103] = em),
            (eg[104] = e0),
            (eg[105] = eL),
            (eg[106] = eX),
            (eg[107] = eQ),
            (eg[108] = eF),
            (eg[109] = et))
          : (et = eg[109]))
      let e7 =
        e1 && eH?.isValid() && null == E
          ? (0, r.jsx)("p", {
              role: "alert",
              className: "text-sm text-secondary",
              children: (0, r.jsx)(h.A, {
                id: "settings.chatGpt.security.mfa.unsupportedRegion",
                defaultMessage: "Text message verification isn\u2019t available for this country code",
              }),
            })
          : null
      ;(eg[110] !== e3
        ? ((es = e3 && (0, r.jsx)("p", { role: "alert", className: "text-sm text-danger", children: e3 })),
          (eg[110] = e3),
          (eg[111] = es))
        : (es = eg[111]),
        eg[112] !== W ||
        eg[113] !== Q ||
        eg[114] !== e8 ||
        eg[115] !== X ||
        eg[116] !== Z ||
        eg[117] !== ee ||
        eg[118] !== et ||
        eg[119] !== e7 ||
        eg[120] !== es
          ? ((er = (0, r.jsxs)(w.OO, {
              className: "gap-4",
              spacing: "large",
              children: [W, Q, e8, X, Z, ee, et, e7, es],
            })),
            (eg[112] = W),
            (eg[113] = Q),
            (eg[114] = e8),
            (eg[115] = X),
            (eg[116] = Z),
            (eg[117] = ee),
            (eg[118] = et),
            (eg[119] = e7),
            (eg[120] = es),
            (eg[121] = er))
          : (er = eg[121]))
      let e9 = w.OO,
        te = w.Es
      ;(eg[122] === Symbol.for("react.memo_cache_sentinel")
        ? ((en = (0, r.jsx)(h.A, { id: "settings.chatGpt.security.cancel", defaultMessage: "Cancel" })), (eg[122] = en))
        : (en = eg[122]),
        eg[123] !== ex || eg[124] !== e0
          ? ((ei = (0, r.jsx)(x.$, { type: "button", color: "secondary", onClick: ex, disabled: e0, children: en })),
            (eg[123] = ex),
            (eg[124] = e0),
            (eg[125] = ei))
          : (ei = eg[125]))
      let tt = x.$,
        ts =
          e0 ||
          (e1 && (!eH?.isValid() || null == E)) ||
          ("totp" === em && null == e2) ||
          (!e1 && "push_auth" !== em && !/^\d{6}$/.test(eB))
      return (
        eg[126] !== e1
          ? ((ea = e1
              ? (0, r.jsx)(h.A, { id: "settings.chatGpt.security.mfa.sendCode", defaultMessage: "Send code" })
              : null),
            (eg[126] = e1),
            (eg[127] = ea))
          : (ea = eg[127]),
        eg[128] !== em
          ? ((eo =
              "push_auth" === em
                ? (0, r.jsx)(h.A, { id: "settings.chatGpt.security.mfa.enable", defaultMessage: "Enable" })
                : null),
            (eg[128] = em),
            (eg[129] = eo))
          : (eo = eg[129]),
        eg[130] !== em || eg[131] !== e1
          ? ((el =
              e1 || "push_auth" === em
                ? null
                : (0, r.jsx)(h.A, { id: "settings.chatGpt.security.mfa.verify", defaultMessage: "Verify" })),
            (eg[130] = em),
            (eg[131] = e1),
            (eg[132] = el))
          : (el = eg[132]),
        eg[133] !== tt || eg[134] !== e0 || eg[135] !== ts || eg[136] !== ea || eg[137] !== eo || eg[138] !== el
          ? ((ec = (0, r.jsxs)(tt, {
              type: "submit",
              color: "primary",
              loading: e0,
              disabled: ts,
              children: [ea, eo, el],
            })),
            (eg[133] = tt),
            (eg[134] = e0),
            (eg[135] = ts),
            (eg[136] = ea),
            (eg[137] = eo),
            (eg[138] = el),
            (eg[139] = ec))
          : (ec = eg[139]),
        eg[140] !== te || eg[141] !== ei || eg[142] !== ec
          ? ((ed = (0, r.jsxs)(te, { children: [ei, ec] })),
            (eg[140] = te),
            (eg[141] = ei),
            (eg[142] = ec),
            (eg[143] = ed))
          : (ed = eg[143]),
        eg[144] !== e9 || eg[145] !== ed
          ? ((eu = (0, r.jsx)(e9, { spacing: "large", children: ed })), (eg[144] = e9), (eg[145] = ed), (eg[146] = eu))
          : (eu = eg[146]),
        eg[147] !== e6 || eg[148] !== U || eg[149] !== $ || eg[150] !== er || eg[151] !== eu
          ? ((ef = (0, r.jsxs)(e6, { as: "form", onSubmit: U, children: [$, er, eu] })),
            (eg[147] = e6),
            (eg[148] = U),
            (eg[149] = $),
            (eg[150] = er),
            (eg[151] = eu),
            (eg[152] = ef))
          : (ef = eg[152]),
        eg[153] !== e5 || eg[154] !== L || eg[155] !== ef
          ? ((eh = (0, r.jsx)(e5, { open: !0, onOpenChange: L, children: ef })),
            (eg[153] = e5),
            (eg[154] = L),
            (eg[155] = ef),
            (eg[156] = eh))
          : (eh = eg[156]),
        eh
      )
    }
    function H() {}
    function V(e, t) {
      let s = e instanceof E.FetchError ? e.status : void 0
      if ("sms-send" === t || "sms-verify" === t) {
        if (409 === s)
          return (0, r.jsx)(h.A, {
            id: "settings.chatGpt.security.mfa.phoneNumberInUse",
            defaultMessage: "This phone number is already in use. Try a different number",
          })
        if (429 === s)
          return "sms-send" === t
            ? (0, r.jsx)(h.A, {
                id: "settings.chatGpt.security.mfa.smsSendThrottled",
                defaultMessage: "You\u2019ve sent too many requests. Wait before trying again",
              })
            : (0, r.jsx)(h.A, {
                id: "settings.chatGpt.security.mfa.verifyThrottled",
                defaultMessage: "You\u2019ve tried too many times. Wait before trying again",
              })
        if ("sms-send" === t)
          return 403 === s
            ? (0, r.jsx)(h.A, {
                id: "settings.chatGpt.security.mfa.phoneNumberNotAllowed",
                defaultMessage: "We couldn\u2019t send a code to this phone number. Try a different number",
              })
            : (0, r.jsx)(h.A, {
                id: "settings.chatGpt.security.mfa.smsSendError",
                defaultMessage: "We couldn\u2019t send a code. Try again",
              })
        if (403 === s)
          return (0, r.jsx)(h.A, {
            id: "settings.chatGpt.security.mfa.smsVerifyRejected",
            defaultMessage: "We couldn\u2019t verify that code. Check the code and try again",
          })
      }
      return "totp-verify" === t && 429 === s
        ? (0, r.jsx)(h.A, {
            id: "settings.chatGpt.security.mfa.verifyThrottled",
            defaultMessage: "You\u2019ve tried too many times. Wait before trying again",
          })
        : "sms-verify" === t || "totp-verify" === t
          ? (0, r.jsx)(h.A, {
              id: "settings.chatGpt.security.mfa.codeVerifyError",
              defaultMessage: "We couldn\u2019t verify the code. Try again",
            })
          : (0, r.jsx)(h.A, {
              id: "settings.chatGpt.security.mfa.verifyError",
              defaultMessage: "Couldn\u2019t complete setup. Check your details and try again",
            })
    }
    function $(e) {
      let t,
        s,
        i,
        o,
        c,
        d,
        u,
        f,
        g,
        p = (0, n.c)(26),
        { accountId: m, action: y, passkeyName: x, onClose: v } = e,
        b = (0, a.jE)()
      ;(p[0] !== m || p[1] !== y.factorId
        ? ((t = () =>
            k.IN.safePost("/accounts/mfa/user/disable_in_house", {
              additionalHeaders: { "ChatGPT-Account-ID": m },
              requestBody: { factor_id: y.factorId },
            })),
          (p[0] = m),
          (p[1] = y.factorId),
          (p[2] = t))
        : (t = p[2]),
        p[3] !== m || p[4] !== v || p[5] !== b
          ? ((s = async (e) => {
              ;(!(async function (e) {
                if (null == e) return
                let t = "unsupported",
                  s = {}
                if (
                  "u" > typeof PublicKeyCredential &&
                  "function" == typeof PublicKeyCredential.signalAllAcceptedCredentials
                ) {
                  s.accepted_credential_count = e.all_accepted_credential_ids.length
                  try {
                    ;(await PublicKeyCredential.signalAllAcceptedCredentials({
                      rpId: e.rp_id,
                      userId: e.user_id_base64url,
                      allAcceptedCredentialIds: e.all_accepted_credential_ids,
                    }),
                      (t = "success"))
                  } catch (e) {
                    ;((t = "failure"), (s.error_name = e instanceof Error ? e.name : "UnknownError"))
                  }
                }
                try {
                  ;(await null)?.addBrowserDatadogRumAction(`passkey_credential_manager_sync_${t}`, s)
                } catch {}
              })(e.passkey_credential_manager_sync),
                await b.invalidateQueries({ queryKey: (0, k.dI)(m).mfa.queryKey }),
                v())
            }),
            (p[3] = m),
            (p[4] = v),
            (p[5] = b),
            (p[6] = s))
          : (s = p[6]),
        p[7] !== t || p[8] !== s
          ? ((i = { mutationFn: t, onSuccess: s }), (p[7] = t), (p[8] = s), (p[9] = i))
          : (i = p[9]))
      let w = (0, l.n)(i)
      if ("passkey" === y.factor && E.FetchError.hasStatus(w.error, 400)) {
        if ("advanced_account_security_minimum_passkeys_required" === w.error.errorCode) {
          let e
          ;(p[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(h.A, {
                id: "settings.chatGpt.security.passkeys.removeBlockedByAasMinimum",
                defaultMessage:
                  "Advanced Account Security requires at least two security keys or passkeys. Add another before removing this one.",
              })),
              (p[10] = e))
            : (e = p[10]),
            (o = e))
        } else if ("advanced_account_security_non_device_bound_passkey_required" === w.error.errorCode) {
          let e
          ;(p[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(h.A, {
                id: "settings.chatGpt.security.passkeys.removeBlockedByAasNonDeviceBound",
                defaultMessage:
                  "Advanced Account Security requires at least one security key or passkey that works across devices. Add another before removing this one.",
              })),
              (p[11] = e))
            : (e = p[11]),
            (o = e))
        }
      }
      p[12] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, r.jsx)(h.A, {
            id: "settings.chatGpt.security.mfa.removeTitle",
            defaultMessage: "Remove authentication method?",
          })),
          (p[12] = c))
        : (c = p[12])
      let A = c
      if ("passkey" === y.factor) {
        let e
        ;(p[13] !== x
          ? ((e = x
              ? (0, r.jsx)(h.A, {
                  id: "settings.chatGpt.security.passkeys.deleteNamedTitle",
                  defaultMessage: "Delete {name}?",
                  values: { name: x },
                })
              : (0, r.jsx)(h.A, {
                  id: "settings.chatGpt.security.passkeys.deleteTitle",
                  defaultMessage: "Delete passkey?",
                })),
            (p[13] = x),
            (p[14] = e))
          : (e = p[14]),
          (A = e))
      }
      return (
        p[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, r.jsx)(h.A, { id: "settings.chatGpt.security.mfa.remove", defaultMessage: "Remove" })),
            (p[15] = d))
          : (d = p[15]),
        p[16] !== w ? ((u = () => w.mutate()), (p[16] = w), (p[17] = u)) : (u = p[17]),
        p[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(h.A, {
              id: "settings.chatGpt.security.mfa.removeDescription",
              defaultMessage: "You won\u2019t be able to use this method to sign in to your account anymore",
            })),
            (p[18] = f))
          : (f = p[18]),
        p[19] !== o || p[20] !== v || p[21] !== w.isError || p[22] !== w.isPending || p[23] !== u || p[24] !== A
          ? ((g = (0, r.jsx)(O.i$, {
              title: A,
              confirmLabel: d,
              onConfirm: u,
              onClose: v,
              isPending: w.isPending,
              isError: w.isError,
              errorMessage: o,
              children: f,
            })),
            (p[19] = o),
            (p[20] = v),
            (p[21] = w.isError),
            (p[22] = w.isPending),
            (p[23] = u),
            (p[24] = A),
            (p[25] = g))
          : (g = p[25]),
        g
      )
    }
    function J(e) {
      let t,
        s,
        i,
        a,
        o,
        l,
        c,
        d,
        f,
        h = (0, n.c)(21),
        { secret: p, email: m, large: y } = e,
        x = (0, g.A)()
      h[0] !== p ? ((t = new URLSearchParams({ secret: p, issuer: "OpenAI" })), (h[0] = p), (h[1] = t)) : (t = h[1])
      let v = `otpauth://totp/${encodeURIComponent(`OpenAI:${m}`)}?${t}`
      ;(h[2] !== v
        ? (({ modules: s } = (0, u.vt)(v, { errorCorrectionLevel: "M" })),
          (i = s.size + 8),
          (a = Array.from(s.data)),
          (h[2] = v),
          (h[3] = s),
          (h[4] = i),
          (h[5] = a))
        : ((s = h[3]), (i = h[4]), (a = h[5])),
        h[6] !== s || h[7] !== a
          ? ((o = a.flatMap((e, t) => (e ? [`M${(t % s.size) + 4},${Math.floor(t / s.size) + 4}h1v1h-1z`] : []))),
            (h[6] = s),
            (h[7] = a),
            (h[8] = o))
          : (o = h[8]))
      let b = o.join(""),
        w = void 0 !== y && y ? "size-61 max-w-full self-center" : "size-48 self-center",
        A = `0 0 ${i} ${i}`
      return (
        h[9] !== x
          ? ((l = x.formatMessage({
              id: "settings.chatGpt.security.mfa.qrLabel",
              defaultMessage: "QR code for authenticator app setup",
            })),
            (h[9] = x),
            (h[10] = l))
          : (l = h[10]),
        h[11] !== i
          ? ((c = (0, r.jsx)("rect", { width: i, height: i, fill: "white" })), (h[11] = i), (h[12] = c))
          : (c = h[12]),
        h[13] !== b ? ((d = (0, r.jsx)("path", { d: b, fill: "black" })), (h[13] = b), (h[14] = d)) : (d = h[14]),
        h[15] !== w || h[16] !== A || h[17] !== l || h[18] !== c || h[19] !== d
          ? ((f = (0, r.jsxs)("svg", { className: w, viewBox: A, role: "img", "aria-label": l, children: [c, d] })),
            (h[15] = w),
            (h[16] = A),
            (h[17] = l),
            (h[18] = c),
            (h[19] = d),
            (h[20] = f))
          : (f = h[20]),
        f
      )
    }
  },
  h4GZ(e, t, s) {
    s.d(t, { m: () => g, nc: () => m, a9: () => y, _M: () => x, Fz: () => v, PW: () => p, UC: () => h })
    var r = s("ASxG"),
      n = s("QdUF"),
      i = s("Kwur"),
      a = s("X1mr"),
      o = s("jEww"),
      l = s("fZLW")
    let c = r.gMt("action", [
        r.Ikc({ action: r.euz("enable"), factor: r.k5n(["totp", "sms", "push_auth", "passkey"]) }),
        r.Ikc({
          action: r.euz("disable"),
          factor: r.k5n(["totp", "sms", "push_auth", "passkey"]),
          factorId: r.YjP().min(1),
        }),
      ]),
      d = r.Ikc({ pwd_auth_time: r.aig(), "https://api.openai.com/mfa": r.Ikc({ required: r.YjP() }).optional() }),
      u = "apm_disable_confirm",
      f = "apm_account_id"
    function h(e, t) {
      let s = c.safeParse({ action: e.get("action"), factor: e.get("factor"), factorId: e.get("factor_id") })
      if (!s.success)
        return (function (e, t) {
          let s = e.get("factor_id")
          if (e.has("factor") || "disable" !== e.get("action") || null == s || 0 === s.length || null == t) return null
          let r = []
          ;(t.factors.totp.some(({ id: e }) => e === s) && r.push("totp"),
            t.factors.sms.some(({ id: e }) => e === s) && r.push("sms"),
            t.factors.push_auth?.id === s && r.push("push_auth"))
          let [n, ...i] = r
          return null == n || i.length > 0 ? null : { action: "disable", factor: n, factorId: s }
        })(e, t)
      if ("passkey_created" === e.get("_tm") && "enable" === e.get("action") && "passkey" === e.get("factor"))
        return { action: "complete", factor: "passkey" }
      let n = r.uRe().safeParse(e.get("action_attempt_id"))
      return n.success ? { ...s.data, actionAttemptId: n.data } : s.data
    }
    function g(e, t = Date.now()) {
      try {
        let s = e.split(".")[1]
        if (null == s) return !1
        let r = d.safeParse(JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))
        if (!r.success) return !1
        let n = r.data.pwd_auth_time < 1e12 ? 1e3 * r.data.pwd_auth_time : r.data.pwd_auth_time,
          i = t - n
        return i >= 0 && i <= 3e4 && r.data["https://api.openai.com/mfa"]?.required === "yes"
      } catch {
        return !1
      }
    }
    function p(e, t) {
      return "true" === e.get(u) && e.get(f) === t
    }
    async function m(e, t = !1) {
      let s = await (0, n.loadBrowserChatGptAuth)()
      if (s?.accountId !== e) return "failed"
      if (!t && g(s.accessToken)) return "ready"
      let r = (0, l.P)()
      ;(r.searchParams.set("view", "advanced-protection"), r.searchParams.set(u, "true"), r.searchParams.set(f, e))
      let i = await (0, o.signInToBrowserSession)(r.toString(), {
        ...(0, a.WF)().auth.reauthenticationParams,
        ...(null == s.email ? {} : { login_hint: s.email }),
      })
      return i.ok ? { redirectUrl: i.url } : "failed"
    }
    async function y(e) {
      let t = await (0, n.loadBrowserChatGptAuth)()
      if (t?.accountId !== e) return "failed"
      let s = (0, l.P)()
      s.searchParams.set("view", "advanced-protection")
      let r = await (0, o.signInToBrowserSession)(s.toString(), {
        ...(0, a.WF)().auth.reauthenticationParams,
        ...(null == t.email ? {} : { login_hint: t.email }),
        post_regenerate_recovery_keys: "true",
      })
      return r.ok ? { redirectUrl: r.url } : "failed"
    }
    async function x(e, t = (0, l.P)().href) {
      let s = await (0, n.loadBrowserChatGptAuth)()
      if (null == s) return "failed"
      if (
        (function (e, t, s = Date.now()) {
          try {
            let r = e.split(".")[1]
            if (null == r) return !1
            let n = d.safeParse(JSON.parse(atob(r.replace(/-/g, "+").replace(/_/g, "/"))))
            if (!n.success) return !1
            let i = s - n.data.pwd_auth_time
            return i >= 0 && i < 24e4 && (!t || n.data["https://api.openai.com/mfa"]?.required === "yes")
          } catch {
            return !1
          }
        })(s.accessToken, "disable" === e.action)
      )
        return "ready"
      if (
        (function (e) {
          if ("passkey" === e.factor || "string" != typeof (0, l.Z)()) return !1
          let t = window,
            s = t.SecurityNative ?? t.webkit?.messageHandlers?.securityNative
          return (
            !!s &&
            (s.postMessage(
              btoa(
                JSON.stringify({
                  type: "refresh",
                  action: e.action,
                  factor: e.factor,
                  factorId: "disable" === e.action ? e.factorId : void 0,
                }),
              ),
            ),
            !0)
          )
        })(e)
      )
        return "native-handoff"
      let r = new URL(t)
      ;(void 0 !== e.actionAttemptId
        ? r.searchParams.set("action_attempt_id", e.actionAttemptId)
        : r.searchParams.delete("action_attempt_id"),
        r.searchParams.set("action", e.action),
        r.searchParams.set("factor", e.factor),
        new URLSearchParams(window.location.search).get("mfa_source"),
        "passkey" === e.factor && r.searchParams.set("view", "passkeys"),
        "disable" === e.action && r.searchParams.set("factor_id", e.factorId))
      let i = await (0, o.signInToBrowserSession)(r.toString(), (0, a.WF)().auth.reauthenticationParams)
      return i.ok ? { redirectUrl: i.url } : "failed"
    }
    async function v(e) {
      if ((await (0, n.loadBrowserChatGptAuth)()) == null) return "failed"
      let t = {
        ...(0, a.WF)().auth.reauthenticationParams,
        ["add" === e ? "post_login_add_password" : "post_login_password_reset"]: "true",
      }
      if ("add" === e && "true" === t["ext-login-allow-phone"] && !t.login_hint)
        try {
          let e = r.Ikc({ phone_number: r.YjP().min(1) }).safeParse(await i.Request.safeGet("/me"))
          if (!e.success) return "failed"
          t.login_hint = e.data.phone_number
        } catch {
          return "failed"
        }
      let s = (0, l.P)(),
        c = await (0, o.signInToBrowserSession)(s.toString(), t)
      return c.ok ? { redirectUrl: c.url } : "failed"
    }
  },
  fZLW(e, t, s) {
    function r() {
      let { pathname: e, protocol: t } = new URL(window.location.href)
      if ("https:" !== t && "http:" !== t) return null
      let s = (("u" < typeof document ? void 0 : document.documentElement.dataset.routerBasename) ?? "/").replace(
        /\/$/,
        "",
      )
      return e.startsWith(`${s}/`) && /^\/security-settings\/?$/i.test(e.slice(s.length)) ? e : null
    }
    s.d(
      t,
      {},
      {
        P: function () {
          return new URL(r() ?? "/settings/security", window.location.origin)
        },
        Z: r,
      },
    )
  },
  LLN1(e, t, s) {
    var r = s("alUj"),
      n = s("niyd"),
      i = s("ruIy"),
      a = s("Y5dp"),
      o = s("Uokk"),
      l = s("ygO2"),
      c = s("fUne"),
      d = s("mUDD"),
      u = s("HOLv"),
      f = s("RNul"),
      h = s("jxU8")
    s.d(
      t,
      {},
      {
        i$: function (e) {
          let t,
            s,
            a,
            u,
            f,
            h,
            g,
            p,
            m,
            y,
            x,
            v = (0, n.c)(38),
            {
              title: b,
              children: w,
              confirmLabel: A,
              onConfirm: M,
              onClose: j,
              onCloseAutoFocus: C,
              isPending: _,
              isError: E,
              errorMessage: S,
              informational: T,
              cancelLabel: k,
              confirmColor: P,
            } = e,
            I = void 0 !== E && E,
            N = void 0 !== T && T
          ;(v[0] !== w ? ((t = null == w ? { "aria-describedby": void 0 } : {}), (v[0] = w), (v[1] = t)) : (t = v[1]),
            v[2] !== C || v[3] !== t
              ? ((s = { ...t, onCloseAutoFocus: C }), (v[2] = C), (v[3] = t), (v[4] = s))
              : (s = v[4]),
            v[5] !== _ || v[6] !== j
              ? ((a = (e) => {
                  e || _ || j()
                }),
                (v[5] = _),
                (v[6] = j),
                (v[7] = a))
              : (a = v[7]),
            v[8] !== _ || v[9] !== M
              ? ((u = (e) => {
                  ;(e.preventDefault(), _ || M())
                }),
                (v[8] = _),
                (v[9] = M),
                (v[10] = u))
              : (u = v[10]),
            v[11] !== b
              ? ((f = (0, r.jsx)(d.OO, {
                  children: (0, r.jsx)(d.c7, { title: (0, r.jsx)(c.L3, { className: "select-none", children: b }) }),
                })),
                (v[11] = b),
                (v[12] = f))
              : (f = v[12]),
            v[13] !== w
              ? ((h =
                  null != w
                    ? (0, r.jsx)(d.OO, {
                        spacing: "large",
                        children: (0, r.jsx)(c.rr, {
                          asChild: !0,
                          children: (0, r.jsx)("div", { className: "text-sm text-secondary", children: w }),
                        }),
                      })
                    : null),
                (v[13] = w),
                (v[14] = h))
              : (h = v[14]),
            v[15] !== S || v[16] !== I
              ? ((g = I
                  ? (0, r.jsx)(d.OO, {
                      children: (0, r.jsx)("p", {
                        role: "alert",
                        className: "text-sm text-danger",
                        children:
                          S ??
                          (0, r.jsx)(o.A, {
                            id: "settings.chatGpt.security.actionFailed",
                            defaultMessage: "Couldn\u2019t complete this action. Please try again",
                          }),
                      }),
                    })
                  : null),
                (v[15] = S),
                (v[16] = I),
                (v[17] = g))
              : (g = v[17]))
          let B = !N
          return (
            v[18] !== k || v[19] !== P || v[20] !== A || v[21] !== N || v[22] !== _ || v[23] !== j
              ? ((p = (0, i.Xw)({
                  Button: l.$,
                  cancelLabel: k,
                  confirmLabel: A,
                  confirmColor: P,
                  informational: N,
                  isPending: _,
                  onClose: j,
                })),
                (v[18] = k),
                (v[19] = P),
                (v[20] = A),
                (v[21] = N),
                (v[22] = _),
                (v[23] = j),
                (v[24] = p))
              : (p = v[24]),
            v[25] !== B || v[26] !== p
              ? ((m = (0, r.jsx)(d.OO, { children: (0, r.jsx)(d.Es, { expandSingleButton: B, children: p }) })),
                (v[25] = B),
                (v[26] = p),
                (v[27] = m))
              : (m = v[27]),
            v[28] !== m || v[29] !== u || v[30] !== f || v[31] !== h || v[32] !== g
              ? ((y = (0, r.jsxs)(d.R4, { as: "form", onSubmit: u, children: [f, h, g, m] })),
                (v[28] = m),
                (v[29] = u),
                (v[30] = f),
                (v[31] = h),
                (v[32] = g),
                (v[33] = y))
              : (y = v[33]),
            v[34] !== y || v[35] !== s || v[36] !== a
              ? ((x = (0, r.jsx)(c.lG, { open: !0, contentProps: s, onOpenChange: a, children: y })),
                (v[34] = y),
                (v[35] = s),
                (v[36] = a),
                (v[37] = x))
              : (x = v[37]),
            x
          )
        },
        kU: function (e) {
          let t,
            s,
            i,
            c,
            d = (0, n.c)(11),
            { ref: f, title: g, subtitle: p, action: m, onBack: y, children: x } = e
          return (
            d[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, r.jsx)(u.I, { className: "rtl:rotate-180", asset: a.x })),
                (s = (0, r.jsx)(o.A, { id: "settings.chatGpt.security.back", defaultMessage: "Back" })),
                (d[0] = t),
                (d[1] = s))
              : ((t = d[0]), (s = d[1])),
            d[2] !== y
              ? ((i = (0, r.jsxs)(l.$, { color: "ghostActive", size: "toolbar", onClick: y, children: [t, s] })),
                (d[2] = y),
                (d[3] = i))
              : (i = d[3]),
            d[4] !== m || d[5] !== x || d[6] !== f || d[7] !== p || d[8] !== i || d[9] !== g
              ? ((c = (0, r.jsx)(h.P, { ref: f, title: g, subtitle: p, action: m, backSlot: i, children: x })),
                (d[4] = m),
                (d[5] = x),
                (d[6] = f),
                (d[7] = p),
                (d[8] = i),
                (d[9] = g),
                (d[10] = c))
              : (c = d[10]),
            c
          )
        },
        mK: function (e) {
          let t,
            s = (0, n.c)(3),
            { isError: i, onRetry: a } = e
          return (
            s[0] !== i || s[1] !== a
              ? ((t = i
                  ? (0, r.jsxs)("div", {
                      role: "alert",
                      className: "flex flex-col items-start gap-3 text-sm text-secondary",
                      children: [
                        (0, r.jsx)(o.A, {
                          id: "settings.chatGpt.security.loadError",
                          defaultMessage: "Couldn\u2019t load security settings. Please try again",
                        }),
                        (0, r.jsx)(l.$, {
                          color: "secondary",
                          size: "toolbar",
                          onClick: a,
                          children: (0, r.jsx)(o.A, { id: "settings.chatGpt.security.retry", defaultMessage: "Retry" }),
                        }),
                      ],
                    })
                  : (0, r.jsxs)("div", {
                      role: "status",
                      className: "flex items-center gap-2 text-sm text-secondary",
                      children: [
                        (0, r.jsx)(f.y, {}),
                        (0, r.jsx)(o.A, {
                          id: "settings.chatGpt.security.loading",
                          defaultMessage: "Loading security settings\u2026",
                        }),
                      ],
                    })),
                (s[0] = i),
                (s[1] = a),
                (s[2] = t))
              : (t = s[2]),
            t
          )
        },
      },
    )
  },
  Y5dp(e, t, s) {
    let r = (0, s("xvF4").a)({
      name: "arrow-left-md-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
        visualBounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
        center: { x: 8.10376, y: 8.000244 },
        insets: { top: 4.14209, right: 3.474731, bottom: 4.141601, left: 3.682251 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.10376, y: 8.000244 }, foreground: { x: 8.10376, y: 8.000244 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.9625 4.3c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-2.4375 2.4375h6.7375c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-6.7375l2.4375 2.4375c0.2125 0.2 0.2125 0.5375 0 0.7375-0.2 0.2125-0.5375 0.2125-0.7375 0l-2.975-2.975c-0.4-0.4-0.4-1.05 0-1.45l2.975-2.975z" fill="currentColor"/>',
      ],
    })
    s.d(t, {}, { x: r })
  },
}
//# sourceMappingURL=65289.3db415a62f.js.map
