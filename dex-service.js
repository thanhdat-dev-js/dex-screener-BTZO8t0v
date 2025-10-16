import { ah as ge, k as e, B as P, O as Te, v as M, ar as G, e4 as js, cw as ve, bb as Pe, eq as pe, u as vs, gf as zs, gp as Os, j as g, gq as Us, gg as F, gr as He, gs as Ie, gt as Vs, gu as Ps, c_ as ze, gv as _s, gw as Bs, b_ as Xs, ff as Gs, cC as Cs, cq as Ys, cA as Qs, dx as Ks, cg as Js, cn as Zs, ch as _e, cD as el, gx as sl, e0 as ls, dy as ll, dz as nl, dA as Ae, e3 as al, bQ as Be, cz as Is, Y as ue, bS as Ss, cF as ks, gy as ns, cb as tl, bU as ol, cf as rl, aa as Le, aG as Ce, c0 as il, s as Z, I as q, gz as cl, p as Xe, gA as ys, da as dl, bO as as, dh as ul, gB as hl, T as X, bP as We, gC as ts, gD as os, aj as Ge, ak as Ye, al as Qe, am as Ke, an as Je, ao as Ze, ap as es, aC as ss, cX as ye, er as xl, X as Me, gE as w, gF as ml, y as rs, V as Fe, gG as O, dP as Oe, G as Ns, H as ws, ey as Ms, gH as pl, M as Ts, q as As, gI as gl, bM as bl, bY as fl, P as Ds, w as Es, x as Ue, z as Ee, gJ as jl, gK as vl, by as Cl, gL as Il, gM as Sl, gN as kl, gO as yl, gP as is, gQ as Nl, gR as wl, gS as Ml, gT as Tl, gU as Al, gV as Dl, gW as El, gX as Hl, gY as Ll, gZ as Wl, dS as Fl, g_ as ql, dT as Rl, c2 as $l, bN as zl, K as Ol, g$ as Ul, cE as Vl, h0 as Hs, ep as Pl, ai as _l, n as Bl, h1 as Xl, h2 as Gl, bZ as we, fj as Yl, fk as Ql, eg as Kl, aV as Jl, b$ as Zl, dU as en, eG as sn } from "../entries/pages_catch-all.CKAqageR.js";
import { b as ln, T as nn, H as an, a as tn } from "./dex-search.service-DiJTKdiP.js";
import { C as qe, t as on, s as rn, E as cn } from "./pair-details-pair-overview-B5ysmZr4.js";
import { AMMPairDetailModal as dn } from "./AMMPairDetailModal-Df8A9VvM.js";
import { D as un } from "./delayed-BQqvMBt4.js";
import { L as cs } from "./live-time-ago-D1RzghzZ.js";
/* empty css                                                                            */
/* empty css                                                                                                            */
/* empty css                                                                                                          */
import { g as hn, a as xn, E as mn } from "./ErrorMessageServerConnection-C6m70Ih8.js";
/* empty css                                                                                                          */
/* empty css                                                                                                       */
/* empty css                                                                                                  */
/* empty css                                                                                          */
import { b as Ls, c as pn } from "./index-N00Skxzp.js";
import { u as ds, C as gn } from "./AMMPairDetailChart-C0qZQgDj.js";
import { W as bn, a as fn, I as ae } from "./chunk-7ELO524Q-D2afWDzh.js";
import { I as je, b as ke } from "./price-alerts-button-B49QRtRz.js";
import { u as jn } from "./upperFirst-ReoRoJlE.js";
import { u as vn } from "./useDEXScreenerConnection-Cj69zVEt.js";
const Re = ({ children: l }) => {
  const { colorMode: s } = ge();
  return e.jsx(Pe, {
    direction: {
      base: "column",
      md: "row"
    },
    spacing: {
      base: 0,
      md: "2"
    },
    minHeight: "12",
    flex: "1",
    alignItems: "center",
    padding: "1",
    borderWidth: 1,
    borderColor: G("gray.100", "blue.900", s),
    borderRadius: "md",
    textTransform: "uppercase",
    children: l
  })
}
  , Cn = ({ containerProps: l, latestBlock: s, stats: n, timeframeKey: t }) => {
    const i = pe[t]
      , { colorMode: o } = ge();
    return e.jsx(P, {
      fontSize: "sm",
      ...l,
      children: e.jsxs(Te, {
        children: [e.jsxs(Re, {
          children: [e.jsx(P, {
            flex: "1",
            textAlign: {
              base: "center",
              md: "right"
            },
            children: e.jsxs(M, {
              color: G("gray.400", "blue.400", o),
              noOfLines: 1,
              children: [i.shorthand, " Volume", e.jsx(M, {
                display: {
                  base: "none",
                  md: "initial"
                },
                children: ":"
              })]
            })
          }), e.jsx(P, {
            display: "flex",
            flex: "1",
            textAlign: {
              base: "center",
              md: "left"
            },
            fontSize: {
              md: "lg"
            },
            children: e.jsx(qe, {
              value: n.volumeUsd,
              children: e.jsx(M, {
                fontWeight: "semibold",
                children: js(n.volumeUsd)
              })
            })
          })]
        }), e.jsxs(Re, {
          children: [e.jsx(P, {
            flex: "1",
            textAlign: {
              base: "center",
              md: "right"
            },
            children: e.jsxs(M, {
              color: G("gray.400", "blue.400", o),
              noOfLines: 1,
              children: [i.shorthand, " Txns", e.jsx(M, {
                display: {
                  base: "none",
                  md: "initial"
                },
                children: ":"
              })]
            })
          }), e.jsx(P, {
            display: "flex",
            flex: "1",
            textAlign: {
              base: "center",
              md: "left"
            },
            fontSize: {
              md: "lg"
            },
            children: e.jsx(qe, {
              value: n.txns,
              children: e.jsx(M, {
                fontWeight: "semibold",
                children: ve(n.txns)
              })
            })
          })]
        }), s && e.jsxs(Re, {
          children: [e.jsx(P, {
            flex: "2",
            textAlign: {
              base: "center",
              md: "right"
            },
            children: e.jsxs(Te, {
              align: "flex-end",
              justifyContent: {
                base: "center",
                md: "flex-end"
              },
              color: G("gray.400", "blue.400", o),
              spacing: "1",
              noOfLines: 1,
              children: [e.jsxs(M, {
                children: [e.jsx(M, {
                  display: {
                    base: "none",
                    md: "initial"
                  },
                  children: "Latest "
                }), "Block", e.jsx(M, {
                  display: {
                    base: "none",
                    md: "initial"
                  },
                  children: ":"
                })]
              }), e.jsx(M, {
                display: {
                  base: "inline-block",
                  md: "none"
                },
                ml: "2px",
                fontSize: "xs",
                textTransform: "none",
                opacity: .5,
                children: e.jsx(cs, {
                  timestamp: s.blockTimestamp
                })
              })]
            })
          }), e.jsxs(P, {
            display: "flex",
            alignItems: "center",
            flex: "3",
            textAlign: {
              base: "center",
              md: "left"
            },
            fontSize: {
              md: "lg"
            },
            children: [e.jsx(qe, {
              value: s.blockNumber,
              children: e.jsx(M, {
                fontWeight: "semibold",
                children: ve(s.blockNumber)
              })
            }), e.jsx(M, {
              noOfLines: 1,
              display: {
                base: "none",
                md: "inline-block"
              },
              ml: 2,
              fontSize: "sm",
              textTransform: "none",
              opacity: .5,
              children: e.jsx(cs, {
                timestamp: s.blockTimestamp
              })
            })]
          })]
        })]
      })
    })
  }
  ;
let In = (l = 21) => {
  let s = ""
    , n = crypto.getRandomValues(new Uint8Array(l));
  for (; l--;) {
    let t = n[l] & 63;
    t < 36 ? s += t.toString(36) : t < 62 ? s += (t - 26).toString(36).toUpperCase() : t < 63 ? s += "_" : s += "-"
  }
  return s
}
  ;
const Ve = ({ children: l, ...s }) => {
  const { navWidth: n } = vs();
  return e.jsx(P, {
    pos: "sticky",
    left: 0,
    w: {
      base: "calc(100% - 1px)",
      lg: `calc(100vw - ${n}px - 25px)`
    },
    ...s,
    children: l
  })
}
  , Se = {
    top: [{
      columnId: "token",
      label: "Token",
      className: "token",
      width: {
        base: "40vw",
        md: "27fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "price",
      label: "Price",
      className: "price",
      width: {
        base: "7fr",
        md: "9fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "pairAge",
      label: "Age",
      className: "pair-age",
      width: {
        base: "5fr",
        md: "5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "txns",
      label: "Txns",
      displayLabel: "Transactions",
      className: "txns",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "volume",
      label: "Volume",
      className: "volume",
      width: {
        base: "7fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "makers",
      label: "Makers",
      className: "makers",
      width: {
        base: "7fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeM5",
      label: "5M",
      className: "price-change-m5",
      width: {
        base: "7.5fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH1",
      label: "1H",
      className: "price-change-h1",
      width: {
        base: "7.5fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH6",
      label: "6H",
      className: "price-change-h6",
      width: {
        base: "7.5fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH24",
      label: "24H",
      className: "price-change-h24",
      width: {
        base: "7.5fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "liquidity",
      label: "Liquidity",
      className: "liquidity",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "marketCap",
      label: "MCAP",
      displayLabel: "Market Cap",
      className: "market-cap",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }],
    new: [{
      columnId: "token",
      label: "Token",
      className: "token",
      width: {
        base: "40vw",
        md: "24fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "price",
      label: "Price",
      className: "price",
      width: {
        base: "11fr",
        md: "11fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "pairAge",
      label: "Age",
      className: "pair-age",
      width: {
        base: "6fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "buys",
      label: "Buys",
      className: "buys",
      width: {
        base: "5.5fr",
        md: "5.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "sells",
      label: "Sells",
      className: "sells",
      width: {
        base: "5.5fr",
        md: "5.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "volume",
      label: "Volume",
      className: "volume",
      width: {
        base: "7.5fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "makers",
      label: "Makers",
      className: "makers",
      width: {
        base: "6fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeM5",
      label: "5M",
      className: "price-change-m5",
      width: {
        base: "6fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH1",
      label: "1H",
      className: "price-change-h1",
      width: {
        base: "6fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH6",
      label: "6H",
      className: "price-change-h6",
      width: {
        base: "6fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH24",
      label: "24H",
      className: "price-change-h24",
      width: {
        base: "6fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "liquidity",
      label: "Liquidity",
      className: "liquidity",
      width: {
        base: "6fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "marketCap",
      label: "MCAP",
      displayLabel: "Market Cap",
      className: "market-cap",
      width: {
        base: "6fr",
        md: "6fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }],
    launchpad: [{
      columnId: "token",
      label: "Token",
      className: "token",
      width: {
        base: "52vw",
        md: "27fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "launchpadProgress",
      label: "Progress",
      className: "launchpad-progress",
      width: {
        base: "8fr",
        md: "10fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "fdv",
      label: "MCAP",
      displayLabel: "Market Cap",
      className: "fdv",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "pairAge",
      label: "Age",
      className: "pair-age",
      width: {
        base: "7fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "volume",
      label: "Volume",
      className: "volume",
      width: {
        base: "6.5fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "txns",
      label: "Txns",
      displayLabel: "Transactions",
      className: "txns",
      width: {
        base: "6.5fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "makers",
      label: "Makers",
      className: "makers",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "price",
      label: "Price",
      className: "price",
      width: {
        base: "10fr",
        md: "10fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeM5",
      label: "5M",
      className: "price-change-m5",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH1",
      label: "1H",
      className: "price-change-h1",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH6",
      label: "6H",
      className: "price-change-h6",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH24",
      label: "24H",
      className: "price-change-h24",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }],
    "launchpad-finalized": [{
      columnId: "token",
      label: "Token",
      className: "token",
      width: {
        base: "52vw",
        md: "27fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "marketCap",
      label: "MCAP",
      displayLabel: "Market Cap",
      className: "fdv",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "pairAge",
      label: "Age",
      className: "pair-age",
      width: {
        base: "7fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "volume",
      label: "Volume",
      className: "volume",
      width: {
        base: "6.5fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "txns",
      label: "Txns",
      displayLabel: "Transactions",
      className: "txns",
      width: {
        base: "6.5fr",
        md: "6.5fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "makers",
      label: "Makers",
      className: "makers",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "price",
      label: "Price",
      className: "price",
      width: {
        base: "10fr",
        md: "10fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeM5",
      label: "5M",
      className: "price-change-m5",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH1",
      label: "1H",
      className: "price-change-h1",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH6",
      label: "6H",
      className: "price-change-h6",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }, {
      columnId: "priceChangeH24",
      label: "24H",
      className: "price-change-h24",
      width: {
        base: "7fr",
        md: "7fr"
      },
      minWidth: {
        base: "100px",
        md: "100px"
      }
    }]
  }
  , N = zs(Se).reduce((l, [s, n]) => ({
    ...l,
    [s]: n.map(t => t.columnId)
  }), {})
  , Ws = (l, s) => {
    let n = "default";
    return s != null && s.startsWith("moonshot") && (n = "launchpad"),
      s === "newPairs" && (n = "newPairs"),
      s === "watchlist" && (n = "watchlist"),
      `@dexscreener/screener-table/${n}/${l}/v1`
  }
  , Sn = F.object({
    columnsHidden: He(F.string()),
    columnsOrder: He(F.string())
  })
  , kn = (l, s) => {
    const n = Ws(l, s)
      , [t, i] = Os(n, void 0, {
        raw: !0
      })
      , o = g.useMemo(() => {
        const m = {
          columnsHidden: [],
          columnsOrder: Se[l].map(({ columnId: r }) => r).filter(r => r !== "token")
        };
        return Us.pipe(Sn).catch(m).parse(t)
      }
        , [t, l])
      , [a, h] = g.useState(o)
      , x = g.useCallback(m => {
        h(m),
          i(JSON.stringify(m))
      }
        , [h, i]);
    return g.useEffect(() => {
      h(o)
    }
      , [o]),
    {
      settings: a,
      setSettings: x
    }
  }
  , yn = ({ className: l, icon: s, ...n }) => e.jsx("button", {
    className: Ie("ds-icon-button", l),
    ...n,
    children: s
  })
  , Y = ({ className: l, children: s, onSort: n, direction: t, aside: i }) => e.jsxs("div", {
    className: Ie("ds-table-th", l),
    children: [!n && s, n && e.jsxs("button", {
      className: Ie("ds-table-th-button", {
        "ds-table-th-button-hl": t !== void 0
      }),
      onClick: n,
      children: [s, t && e.jsx("span", {
        className: "ds-table-th-sort-icon-wrapper",
        children: t === "asc" ? e.jsx(Vs, {
          className: "ds-table-th-sort-icon"
        }) : e.jsx(Ps, {
          className: "ds-table-th-sort-icon"
        })
      })]
    }), i && i]
  })
  , Nn = ({ pricingMode: l, screenerVariant: s, sorting: n, onSort: t, onPricingModeToggleClick: i }) => {
    var h, x, m, r, u, I, j, A, R, D, v, f, T, S, k, $, b, C, E, _, B, se, le, re, d, c, p, y, L, V, Q, ne, ie;
    const o = g.useMemo(() => Object.fromEntries(Se[s].map(({ columnId: ee, label: H, className: de }) => [ee, {
      label: H,
      className: de
    }])), [s])
      , a = g.useCallback(ee => {
        var H;
        return {
          className: `ds-dex-table-th-${(H = o[ee]) == null ? void 0 : H.className}`,
          direction: n.key === ee ? n.order : void 0,
          onSort: () => t(ee)
        }
      }
        , [o, t, n.key, n.order]);
    return e.jsxs("div", {
      className: "ds-dex-table-th",
      children: [e.jsx(Y, {
        ...a("token"),
        children: (h = o.token) == null ? void 0 : h.label
      }), ((x = N[s]) == null ? void 0 : x.includes("moonshot.progress")) && e.jsx(Y, {
        ...a("moonshot.progress"),
        children: (m = o["moonshot.progress"]) == null ? void 0 : m.label
      }), ((r = N[s]) == null ? void 0 : r.includes("launchpadProgress")) && e.jsx(Y, {
        ...a("launchpadProgress"),
        children: (u = o.launchpadProgress) == null ? void 0 : u.label
      }), ((I = N[s]) == null ? void 0 : I.includes("fdv")) && e.jsx(Y, {
        ...a("fdv"),
        children: (j = o.fdv) == null ? void 0 : j.label
      }), ((A = N[s]) == null ? void 0 : A.includes("price")) && e.jsx(Y, {
        ...a("price"),
        aside: e.jsx(ze, {
          label: "Toggle USD/native price",
          shouldWrapChildren: !0,
          children: e.jsx(yn, {
            className: "ds-dex-table-toggle-price-icon-button",
            onClick: i,
            "aria-label": "Toggle USD/native price",
            icon: l === "usd" ? e.jsx(_s, {
              className: "ds-dex-table-toggle-price-icon"
            }) : e.jsx(Bs, {
              className: "ds-dex-table-toggle-price-icon"
            })
          })
        }),
        children: (R = o.price) == null ? void 0 : R.label
      }), ((D = N[s]) == null ? void 0 : D.includes("pairAge")) && e.jsx(Y, {
        ...a("pairAge"),
        children: (v = o.pairAge) == null ? void 0 : v.label
      }), ((f = N[s]) == null ? void 0 : f.includes("txns")) && e.jsx(Y, {
        ...a("txns"),
        children: (T = o.txns) == null ? void 0 : T.label
      }), ((S = N[s]) == null ? void 0 : S.includes("buys")) && e.jsx(Y, {
        ...a("buys"),
        children: (k = o.buys) == null ? void 0 : k.label
      }), (($ = N[s]) == null ? void 0 : $.includes("sells")) && e.jsx(Y, {
        ...a("sells"),
        children: (b = o.sells) == null ? void 0 : b.label
      }), ((C = N[s]) == null ? void 0 : C.includes("volume")) && e.jsx(Y, {
        ...a("volume"),
        children: (E = o.volume) == null ? void 0 : E.label
      }), ((_ = N[s]) == null ? void 0 : _.includes("makers")) && e.jsx(Y, {
        ...a("makers"),
        children: e.jsx(ze, {
          placement: "left",
          label: "Unique wallets that bought or sold this pair",
          children: (B = o.makers) == null ? void 0 : B.label
        })
      }), ((se = N[s]) == null ? void 0 : se.includes("priceChangeM5")) && e.jsx(Y, {
        ...a("priceChangeM5"),
        children: (le = o.priceChangeM5) == null ? void 0 : le.label
      }), ((re = N[s]) == null ? void 0 : re.includes("priceChangeH1")) && e.jsx(Y, {
        ...a("priceChangeH1"),
        children: (d = o.priceChangeH1) == null ? void 0 : d.label
      }), ((c = N[s]) == null ? void 0 : c.includes("priceChangeH6")) && e.jsx(Y, {
        ...a("priceChangeH6"),
        children: (p = o.priceChangeH6) == null ? void 0 : p.label
      }), ((y = N[s]) == null ? void 0 : y.includes("priceChangeH24")) && e.jsx(Y, {
        ...a("priceChangeH24"),
        children: (L = o.priceChangeH24) == null ? void 0 : L.label
      }), ((V = N[s]) == null ? void 0 : V.includes("liquidity")) && e.jsx(Y, {
        ...a("liquidity"),
        children: (Q = o.liquidity) == null ? void 0 : Q.label
      }), ((ne = N[s]) == null ? void 0 : ne.includes("marketCap")) && e.jsx(Y, {
        ...a("marketCap"),
        children: (ie = o.marketCap) == null ? void 0 : ie.label
      })]
    })
  }
  , me = () => e.jsx("span", {
    className: "ds-table-empty-val",
    children: "-"
  })
  , J = ({ children: l, className: s }) => e.jsx("div", {
    className: Ie("ds-table-data-cell", s),
    children: l
  })
  , wn = Xs.memo(({ platformId: l, dexId: s, screenerType: n, timeframeKey: t, screenerVariant: i, pairNumber: o, ammScreenerPair: a, pricingMode: h }) => {
    var _, B, se, le, re, d, c, p, y, L, V, Q, ne, ie, ee;
    const x = Gs()
      , { colorMode: m } = ge()
      , r = l ?? a.platformId ?? a.chainId
      , u = Cs(r)
      , I = n === "home" || n === "watchlist" && l === null
      , j = (n === "home" || n === "chain") && !(u != null && u.isChainAndDEX)
      , A = Is(a) ? a.baseToken.address : a.pairAddress
      , R = H => {
        H.ctrlKey || H.metaKey || (H.preventDefault(),
          r && x({
            platformId: r,
            dexId: s ?? a.dexId ?? "",
            pairAddress: A
          }))
      }
      , D = ue(xn)
      , v = ue(Ss)
      , f = ue(ks)
      , T = Ys(r)
      , S = Qs(a.dexId)
      , k = a.marketCap ?? a.fdv
      , $ = g.useMemo(() => D({
        dsDataParams: hn({
          pair: a
        }),
        cmsParams: a.cmsProfile ? {
          assetId: a.cmsProfile.iconId,
          fit: "crop"
        } : void 0
      }), [a, D])
      , b = Object.fromEntries(Se[i].map(({ columnId: H, className: de }) => [H, de]))
      , C = H => {
        const de = b[H];
        if (de === void 0)
          throw new Error(`Unknown column "${H}"`);
        return `ds-dex-table-row-col-${de}`
      }
      , E = g.useMemo(() => {
        var H;
        return !!((H = a.cmsProfile) != null && H.nsfw)
      }
        , [(_ = a.cmsProfile) == null ? void 0 : _.nsfw]);
    return e.jsxs("a", {
      className: Ie("ds-dex-table-row", `ds-dex-table-row-${i}`),
      href: r && Ks({
        platformId: r,
        pairAddress: A
      }),
      onClick: R,
      children: [e.jsxs(J, {
        className: C("token"),
        children: [e.jsxs("span", {
          className: "ds-dex-table-row-badge-pair-no",
          children: ["#", o]
        }), I ? e.jsx("img", {
          className: "ds-dex-table-row-chain-icon",
          src: r && v(r),
          title: r && T,
          width: "16px",
          height: "16px",
          loading: "lazy"
        }) : null, j ? e.jsx("img", {
          className: "ds-dex-table-row-dex-icon",
          src: a.dexId && f(a.dexId),
          title: a.dexId && S,
          width: "14px",
          height: "14px",
          loading: "lazy"
        }) : null, $ && a.chainId ? e.jsxs("div", {
          className: "ds-dex-table-row-token-icon",
          children: [e.jsx("img", {
            className: "ds-dex-table-row-token-icon-img",
            src: $,
            title: a.baseToken.name,
            loading: "lazy"
          }), E && e.jsx("div", {
            className: "ds-dex-table-row-token-icon-blur"
          })]
        }) : e.jsx("span", {
          className: "ds-dex-table-row-token-icon ds-dex-table-row-token-icon-unknown",
          children: "?"
        }), a.labels && a.labels.length > 0 && e.jsx(e.Fragment, {
          children: a.labels.map(H => e.jsx("span", {
            className: "ds-dex-table-row-badge ds-dex-table-row-badge-label",
            children: H
          }, H))
        }), Js(a.boosts) ? e.jsx(Zs, {
          className: "ds-dex-table-row-base-token-symbol",
          children: a.baseToken.symbol
        }) : e.jsx("span", {
          className: "ds-dex-table-row-base-token-symbol",
          children: a.baseToken.symbol
        }), e.jsx("span", {
          className: "ds-dex-table-row-token-divider",
          children: "/"
        }), e.jsx("span", {
          className: "ds-dex-table-row-quote-token-symbol",
          children: a.quoteToken.symbol
        }), e.jsxs("div", {
          className: "ds-dex-table-row-base-token-name",
          children: [e.jsx("span", {
            className: "ds-dex-table-row-base-token-name-text",
            children: a.baseToken.name
          }), a.boosts !== void 0 && a.boosts.active > 0 && e.jsxs("span", {
            className: "ds-dex-table-row-base-token-name-boosts",
            children: [e.jsx(_e, {}), " ", a.boosts.active]
          }), el(a) ? e.jsx(ln, {
            className: "ds-dex-table-row-base-token-name-moonshot-icon"
          }) : null]
        })]
      }), ((B = N[i]) == null ? void 0 : B.includes("launchpadProgress")) && sl(a) && e.jsx(J, {
        padding: 0,
        className: C("launchpadProgress"),
        children: e.jsx(P, {
          py: 2.5,
          my: -2.5,
          marginInline: -2,
          width: "calc(100% + var(--chakra-space-4))",
          bg: `linear-gradient(to right, ${G(ns.launchpadAlpha[300], ns.launchpadAlpha[200], m)} ${a.launchpad.progress}%, rgba(0, 0, 0, 0) ${a.launchpad.progress}%)`,
          children: e.jsxs(M, {
            pr: 2,
            children: [a.launchpad.progress, "%"]
          })
        })
      }), ((se = N[i]) == null ? void 0 : se.includes("fdv")) && e.jsx(J, {
        className: C("fdv"),
        children: k ? ls(k) : "-"
      }), e.jsxs(J, {
        className: Ie("ds-dex-table-row-col-price", {
          "ds-dex-table-row-col-price-long": a.priceUsd && a.priceUsd.length >= 16
        }),
        children: [h === "usd" && a.priceUsd && ll(a.priceUsd), (!a.priceUsd || h === "quote") && nl(a.price, a.quoteToken.symbol)]
      }), e.jsx(J, {
        className: C("pairAge"),
        children: (a.pairCreatedAt && e.jsx(nn, {
          singleUnit: i !== "new",
          timestamp: a.pairCreatedAt
        })) ?? e.jsx(me, {})
      }), ((le = N[i]) == null ? void 0 : le.includes("txns")) && e.jsx(J, {
        className: C("txns"),
        children: ve(a.txns[t].buys + a.txns[t].sells)
      }), ((re = N[i]) == null ? void 0 : re.includes("buys")) && e.jsx(J, {
        className: C("buys"),
        children: ve(a.txns[t].buys)
      }), ((d = N[i]) == null ? void 0 : d.includes("sells")) && e.jsx(J, {
        className: C("sells"),
        children: ve(a.txns[t].sells)
      }), ((c = N[i]) == null ? void 0 : c.includes("volume")) && e.jsx(J, {
        className: C("volume"),
        children: a.volume[t] ? js(a.volume[t] ?? 0) : e.jsx(me, {})
      }), ((p = N[i]) == null ? void 0 : p.includes("makers")) && e.jsx(J, {
        className: C("makers"),
        children: (y = a.makers) != null && y[t] ? ve(a.makers[t] ?? 0) : e.jsx(me, {})
      }), ((L = N[i]) == null ? void 0 : L.includes("priceChangeM5")) && e.jsx(J, {
        className: C("priceChangeM5"),
        children: e.jsx(Ae, {
          value: a.priceChange.m5,
          empty: e.jsx(me, {})
        })
      }), ((V = N[i]) == null ? void 0 : V.includes("priceChangeH1")) && e.jsx(J, {
        className: C("priceChangeH1"),
        children: e.jsx(Ae, {
          value: a.priceChange.h1,
          empty: e.jsx(me, {})
        })
      }), ((Q = N[i]) == null ? void 0 : Q.includes("priceChangeH6")) && e.jsx(J, {
        className: C("priceChangeH6"),
        children: e.jsx(Ae, {
          value: a.priceChange.h6,
          empty: e.jsx(me, {})
        })
      }), ((ne = N[i]) == null ? void 0 : ne.includes("priceChangeH24")) && e.jsx(J, {
        className: C("priceChangeH24"),
        children: e.jsx(Ae, {
          value: a.priceChange.h24,
          empty: e.jsx(me, {})
        })
      }), ((ie = N[i]) == null ? void 0 : ie.includes("liquidity")) && e.jsx(J, {
        className: C("liquidity"),
        children: a.liquidity ? al(a.liquidity.usd) : e.jsx(me, {})
      }), ((ee = N[i]) == null ? void 0 : ee.includes("marketCap")) && e.jsx(J, {
        className: C("marketCap"),
        children: a.marketCap ? ls(a.marketCap) : e.jsx(me, {})
      })]
    })
  }
    , (l, s) => {
      const n = [l.platformId, l.dexId, l.screenerType, l.timeframeKey, l.screenerVariant, l.pairNumber, l.ammScreenerPair, l.pricingMode]
        , t = [s.platformId, s.dexId, s.screenerType, s.timeframeKey, s.screenerVariant, s.pairNumber, s.ammScreenerPair, s.pricingMode];
      return Be(n, t)
    }
  )
  , Mn = l => {
    const { isLoading: s, platformId: n, dexId: t, screenerType: i, timeframeKey: o, latestScreenerTimeframeKey: a, screenerVariant: h, screenerPairs: x, page: m, isSwitchingPage: r, sorting: u, onSort: I, settings: j, customScreenerId: A } = l
      , R = ue(Le)
      , { colorMode: D } = ge()
      , [v, f] = g.useState("usd")
      , T = () => {
        R.track({
          event: "screenerTable:togglePricingMode"
        }),
          f(v === "usd" ? "quote" : "usd")
      }
      , S = a ? a !== o : !1;
    g.useMemo(() => Ws(h, A), [A, h]),
      g.useMemo(() => Se[h].map(b => b.columnId), [h]);
    const k = tl("breakpoints", "md")
      , $ = g.useMemo(() => Tn({
        columns: Se[h],
        settings: j,
        screenerVariant: h,
        md: k
      }), [k, h, j]);
    return g.useMemo(() => In(), []),
      e.jsxs(e.Fragment, {
        children: [e.jsxs(ol, {
          defer: !1,
          children: [!1, e.jsx("style", {
            id: "RUNTIME STYLES",
            children: $
          })]
        }), e.jsxs("div", {
          className: Ie("ds-dex-table", `ds-dex-table-${h}`),
          children: [e.jsx(Nn, {
            onPricingModeToggleClick: T,
            pricingMode: v,
            screenerVariant: h,
            sorting: u,
            onSort: I
          }), !s && !S && !r && a && x.map((b, C) => e.jsx(wn, {
            platformId: n,
            dexId: t,
            screenerType: i,
            timeframeKey: a,
            screenerVariant: h,
            pairNumber: (m - 1) * 100 + (C + 1),
            ammScreenerPair: b,
            pricingMode: v
          }, n ? `${n}:${b.pairAddress}` : `${b.platformId ?? b.chainId}:${b.pairAddress}`))]
        }), !s && !S && x && x.length === 0 && e.jsx(Ve, {
          children: e.jsx("p", {
            className: "ds-dex-table-empty",
            children: "Nothing to see here..."
          })
        }), (s || S || r) && e.jsx(Ve, {
          children: e.jsx(rl, {
            size: "sm",
            p: 4,
            color: G("gray.500", "blue.600", D)
          })
        })]
      })
  }
  ;
function Tn(l) {
  const { columns: s, settings: n, screenerVariant: t, md: i } = l
    , o = r => `.ds-dex-table-${r}`
    , a = (r, u) => `${o(r)} .ds-dex-table-th-${u}, ${o(r)} .ds-dex-table-row-col-${u}`
    , h = []
    , x = [];
  for (let r = 0; r < s.length; r++) {
    const u = s[r];
    if (!u)
      continue;
    const I = n.columnsHidden.includes(u.columnId);
    if (h.push(`${a(t, u.className)} {
        display: ${I ? "none" : "flex"} !important;
      }`),
      !I)
      if (u.columnId === "token")
        x.push({
          ...u,
          order: -1
        });
      else {
        let j = n.columnsOrder.indexOf(u.columnId);
        j === -1 && (j = s.length + r),
          x.push({
            ...u,
            order: j
          })
      }
  }
  x.sort((r, u) => r.order - u.order);
  for (const r of x) {
    const u = s.find(I => I.columnId === r.columnId);
    u && h.push(`${a(t, u.className)} {
          order: ${r.order};
        }`)
  }
  const m = x[x.length - 1];
  return m && (h.push(`${o(t)} .ds-table-th, ${o(t)} .ds-table-data-cell { 
        border-right-width: 1px; 
      }`),
    h.push(`${a(t, m.className)} {
        border-right-width: 0;
      }`)),
    h.push(`
    ${o(t)} {
      --ds-dex-screener-column-layout: ${x.map(r => r.width.base).join(" ")} !important;
      min-width: calc(${x.map(r => r.minWidth.base).join(" + ")});
    }
  `),
    h.push(`
    @media screen and (min-width: ${i}) {
      ${o(t)} {
        --ds-dex-screener-column-layout: ${x.map(r => r.width.md).join(" ")} !important;
        min-width: calc(${x.map(r => r.minWidth.md).join(" + ")});
      }
    }
  `),
    h.join(`
`)
}
const De = ({ icon: l, color: s, label: n, tooltipLabel: t, value: i, isDisabled: o, onChange: a }) => {
  const h = Ce(i)
    , { colorMode: x } = ge()
    , m = il({
      base: !1,
      md: !0,
      "3xl": !1
    }, {
      fallback: "md"
    })
    , r = g.useCallback(() => {
      const u = !h.current;
      a == null || a(u)
    }
      , [h, a]);
  return e.jsx(ze, {
    isDisabled: !m,
    label: t,
    children: e.jsxs(Z, {
      role: "group",
      onClick: r,
      variant: "outline",
      size: "sm",
      bg: i ? G("blackAlpha.50", "whiteAlpha.50", x) : void 0,
      _hover: {},
      _active: {},
      _focus: {
        boxShadow: "none"
      },
      px: "3",
      isDisabled: o,
      children: [e.jsx(q, {
        as: l,
        color: s
      }), e.jsx(M, {
        lineHeight: 1,
        display: {
          md: "none",
          "3xl": "initial"
        },
        ml: 1,
        color: i ? s : void 0,
        children: n
      }), e.jsx(q, {
        ml: 1,
        as: cl,
        opacity: i ? void 0 : .2,
        color: i ? s : void 0,
        _groupHover: {
          opacity: 1
        },
        transition: "opacity 0.25s"
      })]
    })
  })
}
  , An = {
    eti: !1,
    boosts: !1,
    ads: !1,
    launchpad: !1
  }
  , Dn = ({ isVisible: l, isDisabled: s, value: n = An, onChange: t }) => {
    const i = Ce(n)
      , { colorMode: o } = ge()
      , a = g.useCallback(r => {
        t == null || t({
          ...i.current,
          eti: r
        })
      }
        , [t, i])
      , h = g.useCallback(r => {
        t == null || t({
          ...i.current,
          boosts: r
        })
      }
        , [t, i])
      , x = g.useCallback(r => {
        t == null || t({
          ...i.current,
          ads: r
        })
      }
        , [t, i])
      , m = g.useCallback(r => {
        t == null || t({
          ...i.current,
          launchpad: r
        })
      }
        , [t, i]);
    return e.jsxs(Xe, {
      sx: {
        "> button:not(:first-of-type)": {
          borderLeftWidth: 0
        }
      },
      isAttached: !0,
      role: void 0,
      children: [l.eti ? e.jsx(De, {
        icon: ys,
        color: G("accent.550", "accent.200", o),
        label: "Profile",
        tooltipLabel: "Has Profile",
        isDisabled: s,
        value: n == null ? void 0 : n.eti,
        onChange: a
      }) : null, l.boosts ? e.jsx(De, {
        icon: _e,
        color: "boost.accent.screener",
        label: "Boosted",
        tooltipLabel: "Is Boosted",
        isDisabled: s,
        value: n == null ? void 0 : n.boosts,
        onChange: h
      }) : null, l.ads ? e.jsx(De, {
        icon: Ls,
        color: G("accent.darkGreen", "accent.lightGreen", o),
        label: "Ads",
        tooltipLabel: "Is Advertising",
        isDisabled: s,
        value: n == null ? void 0 : n.ads,
        onChange: x
      }) : null, l.launchpad ? e.jsx(De, {
        icon: pn,
        color: G("launchpad.500", "launchpad.400", o),
        label: "Launchpad",
        tooltipLabel: "Is launchpad token",
        isDisabled: s,
        value: n == null ? void 0 : n.launchpad,
        onChange: m
      }) : null]
    })
  }
  , Fs = ["txns", "buys", "sells", "volume", "priceChange"]
  , qs = ["liquidity", "marketCap", "fdv", "pairAge", "recentPurchasedImpressions", "activeBoosts", "launchpadProgress"]
  , En = ["enhancedTokenInfo"]
  , Hn = ["labels"]
  , Ln = l => {
    if (!l.query || !l.query.filters)
      return 0;
    let s = 0;
    return !l.excludePlatforms && l.query.filters.chainIds && (s += 1),
      !l.excludeDexes && l.query.filters.dexIds && (s += 1),
      Fs.forEach(n => {
        var i, o;
        const t = (o = (i = l.query) == null ? void 0 : i.filters) == null ? void 0 : o[n];
        t && Object.keys(t).forEach(a => {
          ["min", "max"].forEach(h => {
            var x;
            ((x = t[a]) == null ? void 0 : x[h]) !== void 0 && (s += 1)
          }
          )
        }
        )
      }
      ),
      qs.forEach(n => {
        ["min", "max"].forEach(t => {
          var o, a;
          const i = (a = (o = l.query) == null ? void 0 : o.filters) == null ? void 0 : a[n];
          i && i[t] !== void 0 && (s += 1)
        }
        )
      }
      ),
      En.forEach(n => {
        var t, i;
        (i = (t = l.query) == null ? void 0 : t.filters) != null && i[n] && (s += 1)
      }
      ),
      Hn.forEach(n => {
        var i, o;
        const t = (o = (i = l.query) == null ? void 0 : i.filters) == null ? void 0 : o[n];
        t !== void 0 && t.length && (s += 1)
      }
      ),
      s
  }
  , Rs = l => (l == null ? void 0 : l.some(s => s === "pumpswap" || s === "raydium")) ?? !1
  , us = ({ isChecked: l }) => e.jsx(q, {
    as: ye,
    opacity: l ? 1 : .1,
    mr: 2
  })
  , hs = {
    variant: "outline",
    _focus: {
      boxShadow: "none"
    }
  }
  , xs = {
    variant: "solid",
    colorScheme: "blue",
    borderWidth: 1,
    borderColor: "transparent",
    _hover: {}
  }
  , ms = ({ type: l, platformId: s, value: n, onChange: t, buttonProps: i }) => {
    const o = dl()
      , { discoverableChains: a } = as()
      , h = Cs(l === "dex" ? s ?? void 0 : void 0)
      , x = g.useMemo(() => l === "platform" ? a.map(f => f.slug) : l === "dex" && h ? h.dexes : ul, [h, a, l])
      , [m, r] = g.useState(ps(x, n))
      , u = m.length === x.length;
    ds(() => {
      const f = m.length === x.length;
      l === "platform" && n === "all" && !f && r(x)
    }
      , [l, n]),
      ds(() => {
        l === "dex" && r(x)
      }
        , [l, n, s]),
      g.useEffect(() => {
        r(ps(x, n))
      }
        , [x, n]);
    const I = ue(Ss)
      , j = ue(ks)
      , A = f => {
        u ? r([f]) : m.includes(f) ? r(m.filter(T => T !== f)) : r([...m, f])
      }
      , R = () => {
        t(u ? "all" : m),
          o.onClose()
      }
      , { chains: D, dexes: v } = as();
    return e.jsxs(e.Fragment, {
      children: [e.jsxs(Z, {
        onClick: o.onOpen,
        ...i,
        isDisabled: (i == null ? void 0 : i.isDisabled) || l === "dex" && !s,
        children: [n === "all" && (l === "platform" ? "All Platforms" : "All DEXes"), n !== "all" && hl(n) && n.length === 1 && e.jsxs(X, {
          as: "span",
          display: "flex",
          alignItems: "center",
          children: [e.jsx(We, {
            mr: 2,
            src: l === "platform" ? I(n[0]) : j(n[0]),
            w: "22px",
            h: "22px",
            loading: "lazy"
          }), l === "platform" && ts(D, n[0]), l === "dex" && os(v, n[0])]
        }), n !== "all" && n.length > 1 && e.jsxs(Te, {
          spacing: 1,
          children: [n.slice(0, 5).map(f => e.jsx(We, {
            src: l === "platform" ? I(f) : j(f),
            w: "22px",
            h: "22px",
            loading: "lazy"
          }, f)), n.length > 6 && e.jsxs(X, {
            as: "span",
            opacity: .5,
            fontSize: "sm",
            pl: 1,
            children: ["+", m.length - 6]
          })]
        })]
      }), o.isOpen && e.jsxs(Ge, {
        size: "4xl",
        scrollBehavior: "inside",
        onClose: o.onClose,
        motionPreset: "none",
        blockScrollOnMount: !1,
        isOpen: !0,
        children: [e.jsx(Ye, {}), e.jsxs(Qe, {
          children: [e.jsx(Ke, {}), e.jsx(Je, {
            children: e.jsxs(Ze, {
              size: "md",
              children: ["Select ", l === "platform" ? "Platforms" : "DEXes"]
            })
          }), e.jsx(es, {
            p: 5,
            children: e.jsxs(bn, {
              justify: "center",
              spacing: 3,
              children: [e.jsxs(Z, {
                onClick: () => r(x),
                size: {
                  base: "sm",
                  lg: "md"
                },
                ...hs,
                ...u ? xs : void 0,
                children: [e.jsx(us, {
                  isChecked: u
                }), l === "platform" && "All Platforms", l === "dex" && "All DEXes"]
              }), x.map(f => e.jsx(fn, {
                children: e.jsxs(Z, {
                  onClick: () => A(f),
                  size: {
                    base: "sm",
                    lg: "md"
                  },
                  ...hs,
                  ...!u && m.includes(f) ? xs : void 0,
                  children: [e.jsx(us, {
                    isChecked: !u && (m.includes(f) ?? !1)
                  }), e.jsxs(X, {
                    as: "span",
                    display: "flex",
                    alignItems: "center",
                    children: [e.jsx(We, {
                      src: l === "platform" ? I(f) : j(f),
                      w: "16px",
                      h: "16px",
                      mr: "7px",
                      loading: "lazy"
                    }), l === "platform" && ts(D, f), l === "dex" && os(v, f)]
                  })]
                })
              }, f))]
            })
          }), e.jsx(ss, {
            children: e.jsx(Z, {
              onClick: R,
              isDisabled: m.length === 0,
              children: "Save"
            })
          })]
        })]
      })]
    })
  }
  ;
function ps(l, s) {
  return s === "all" ? l : s
}
const te = ({ children: l, labelWidth: s, ...n }) => e.jsx(Pe, {
  direction: {
    base: "column",
    xl: "row"
  },
  spacing: {
    base: 2,
    xl: 3
  },
  align: "center",
  ...n,
  sx: {
    "> span": {
      xl: {
        w: s ?? "85px",
        textAlign: "right"
      }
    }
  },
  children: l
})
  , U = l => e.jsx(Oe, {
    inputMode: "numeric",
    size: "sm",
    fontSize: {
      base: "16px",
      lg: "sm"
    },
    ...l
  })
  , W = (l, s) => {
    if (l != null)
      return s
  }
  , ce = F.object({
    min: F.number().optional().nullable(),
    max: F.number().optional().nullable()
  })
  , Wn = F.object({
    filters: F.object({
      chainIds: F.union([He(F.string()), F.literal("all")]).nullable().optional(),
      dexIds: F.union([He(F.string()), F.literal("all")]).nullable().optional(),
      enhancedTokenInfo: F.boolean().optional(),
      activeBoosts: ce.optional(),
      recentPurchasedImpressions: ce.optional(),
      txns: F.record(ce).optional(),
      buys: F.record(ce).optional(),
      sells: F.record(ce).optional(),
      volume: F.record(ce).optional(),
      priceChange: F.record(ce).optional(),
      liquidity: ce.optional(),
      marketCap: ce.optional(),
      fdv: ce.optional(),
      pairAge: ce.optional(),
      launchpadProgress: ce.optional(),
      labels: F.string().optional(),
      baseTokenSuffixes: F.string().optional()
    }).optional()
  })
  , Fn = l => {
    var t, i;
    const s = (l == null ? void 0 : l.filters) ?? {};
    return {
      filters: {
        chainIds: s.chainIds ?? "all",
        dexIds: s.dexIds ?? "all",
        enhancedTokenInfo: s.enhancedTokenInfo ?? !1,
        activeBoosts: s.activeBoosts ?? {},
        recentPurchasedImpressions: s.recentPurchasedImpressions ?? {},
        txns: s.txns ?? {},
        buys: s.buys ?? {},
        sells: s.sells ?? {},
        volume: s.volume ?? {},
        priceChange: s.priceChange ?? {},
        liquidity: s.liquidity ?? {},
        marketCap: s.marketCap ?? {},
        fdv: s.fdv ?? {},
        pairAge: s.pairAge ?? {},
        launchpadProgress: s.launchpadProgress ?? {},
        labels: (t = s.labels) == null ? void 0 : t.join(", "),
        baseTokenSuffixes: (i = s.baseTokenSuffixes) == null ? void 0 : i.join(", ")
      }
    }
  }
  , qn = ({ customScreenerParams: l, options: s, onChange: n, onClose: t }) => {
    var j, A, R, D, v, f, T, S, k, $, b, C, E, _, B, se, le, re;
    const { colorMode: i } = ge()
      , o = Fn(l ?? (s == null ? void 0 : s.defaultParams))
      , a = xl({
        defaultValues: o,
        resolver: on(Wn)
      })
      , h = g.useRef(null)
      , x = a.handleSubmit(d => {
        if (!d.filters && !(l != null && l.filters)) {
          n(null);
          return
        }
        const c = {}
          , { filters: p } = d;
        p && (Fs.forEach(y => {
          Object.keys((p == null ? void 0 : p[y]) ?? {}).forEach(L => {
            ["min", "max"].forEach(V => {
              var ne, ie, ee;
              const Q = (ie = (ne = p == null ? void 0 : p[y]) == null ? void 0 : ne[L]) == null ? void 0 : ie[V];
              Q != null && (c[y] = {
                ...c[y],
                [L]: {
                  ...(ee = c[y]) == null ? void 0 : ee[L],
                  [V]: Q
                }
              })
            }
            )
          }
          )
        }
        ),
          qs.forEach(y => {
            ["min", "max"].forEach(L => {
              var Q;
              const V = (Q = p == null ? void 0 : p[y]) == null ? void 0 : Q[L];
              V != null && (c[y] = {
                ...c == null ? void 0 : c[y],
                [L]: V
              })
            }
            )
          }
          ),
          p != null && p.chainIds && (p == null ? void 0 : p.chainIds) !== "all" && (c.chainIds = [...p.chainIds]),
          p != null && p.dexIds && (p == null ? void 0 : p.dexIds) !== "all" && (c.dexIds = [...p.dexIds]),
          p != null && p.enhancedTokenInfo && (c.enhancedTokenInfo = !0),
          p.labels && (c.labels = p.labels.split(",").map(y => y.trim()).filter(y => !!y)),
          p.baseTokenSuffixes && (c.baseTokenSuffixes = p.baseTokenSuffixes.split(",").map(y => y.trim()).filter(y => !!y))),
          n({
            filters: c
          }),
          t()
      }
      )
      , m = () => {
        s != null && s.resetToEmpty || !(s != null && s.defaultParams) ? n(null) : n(s.defaultParams),
          t()
      }
      , r = {
        borderColor: Me("accent.350", "accent.700"),
        bg: Me("accent.25", "accent.925")
      }
      , u = a.watch()
      , I = Rs(((j = u.filters) == null ? void 0 : j.dexIds) === "all" ? void 0 : ((A = u.filters) == null ? void 0 : A.dexIds) ?? void 0);
    return e.jsxs(Ge, {
      size: {
        base: "4xl",
        lg: "2xl"
      },
      scrollBehavior: "inside",
      onClose: t,
      motionPreset: "none",
      blockScrollOnMount: !1,
      isOpen: !0,
      children: [e.jsx(Ye, {}), e.jsxs(Qe, {
        children: [e.jsx(Ke, {}), e.jsx(Je, {
          children: e.jsx(Ze, {
            size: "md",
            children: "Customize Filters"
          })
        }), e.jsx(es, {
          p: 5,
          children: e.jsxs(P, {
            as: "form",
            ref: h,
            onSubmit: x,
            fontSize: "sm",
            sx: {
              "select, input": {
                _disabled: {
                  opacity: .7,
                  color: Me("accent.550", "red.300"),
                  fontWeight: "semibold"
                }
              }
            },
            children: [e.jsxs(te, {
              mb: 5,
              children: [e.jsx(w, {
                control: a.control,
                name: "filters.chainIds",
                render: ({ field: d }) => e.jsx(ms, {
                  type: "platform",
                  value: ml(d.value) ? d.value : "all",
                  onChange: c => {
                    d.onChange(c === "all" ? null : c),
                      a.setValue("filters.dexIds", [])
                  }
                  ,
                  buttonProps: {
                    w: "100%",
                    variant: "outline",
                    isDisabled: s == null ? void 0 : s.disablePlatformPicker
                  }
                })
              }), e.jsx(w, {
                control: a.control,
                name: "filters.dexIds",
                render: ({ field: d }) => {
                  var y, L;
                  const c = ws((y = u.filters) == null ? void 0 : y.chainIds) && ((L = u.filters) == null ? void 0 : L.chainIds.length) === 1 ? u.filters.chainIds[0] ?? null : null
                    , p = d.value === void 0 || d.value === null || d.value === "all" || d.value.length === 0 ? "all" : d.value;
                  return e.jsx(ms, {
                    type: "dex",
                    platformId: c,
                    value: p,
                    onChange: V => d.onChange(V === "all" ? null : V),
                    buttonProps: {
                      w: "100%",
                      variant: "outline",
                      isDisabled: s == null ? void 0 : s.disableDexPicker
                    }
                  })
                }
              })]
            }), e.jsxs(P, {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              my: 5,
              opacity: .6,
              children: [e.jsx(rs, {}), e.jsx(X, {
                as: "span",
                flexShrink: 0,
                fontSize: "xs",
                mx: 2,
                textTransform: "uppercase",
                children: "Filters (Optional)"
              }), e.jsx(rs, {})]
            }), e.jsxs(Fe, {
              spacing: {
                base: 8,
                lg: 6
              },
              align: "stretch",
              children: [e.jsxs(te, {
                children: [e.jsx(X, {
                  as: "span",
                  flexShrink: 0,
                  children: "Profile:"
                }), e.jsxs(Xe, {
                  sx: {
                    "> button:not(:first-of-type)": {
                      borderLeftWidth: 0
                    }
                  },
                  isAttached: !0,
                  role: void 0,
                  flex: "1",
                  width: "100%",
                  children: [e.jsx(w, {
                    render: ({ field: d }) => {
                      const c = G("accent.550", "accent.200", i);
                      return e.jsxs(Z, {
                        role: "group",
                        flex: "1",
                        onClick: () => d.onChange(!d.value),
                        variant: "outline",
                        size: "sm",
                        bg: d.value ? G("blackAlpha.50", "whiteAlpha.50", i) : void 0,
                        _hover: {},
                        _active: {},
                        _focus: {
                          boxShadow: "none"
                        },
                        px: "3",
                        children: [e.jsx(q, {
                          as: ys,
                          color: c
                        }), e.jsx(M, {
                          lineHeight: 1,
                          ml: 1,
                          color: d.value ? c : void 0,
                          children: "Profile"
                        }), e.jsx(q, {
                          ml: 1,
                          as: ye,
                          opacity: d.value ? void 0 : .2,
                          color: d.value ? c : void 0,
                          _groupHover: {
                            opacity: 1
                          },
                          transition: "opacity 0.25s"
                        })]
                      })
                    }
                    ,
                    control: a.control,
                    name: "filters.enhancedTokenInfo"
                  }), e.jsx(w, {
                    render: ({ field: d }) => {
                      const c = "boost.accent.screener";
                      return e.jsxs(Z, {
                        role: "group",
                        flex: "1",
                        onClick: () => d.onChange(d.value ? 0 : 1),
                        variant: "outline",
                        size: "sm",
                        bg: d.value ? G("blackAlpha.50", "whiteAlpha.50", i) : void 0,
                        _hover: {},
                        _active: {},
                        _focus: {
                          boxShadow: "none"
                        },
                        px: "3",
                        children: [e.jsx(q, {
                          as: _e,
                          color: c
                        }), e.jsx(M, {
                          lineHeight: 1,
                          ml: 1,
                          color: d.value ? c : void 0,
                          children: "Boosted"
                        }), e.jsx(q, {
                          ml: 1,
                          as: ye,
                          opacity: d.value ? void 0 : .2,
                          color: d.value ? c : void 0,
                          _groupHover: {
                            opacity: 1
                          },
                          transition: "opacity 0.25s"
                        })]
                      })
                    }
                    ,
                    control: a.control,
                    name: "filters.activeBoosts.min"
                  }), e.jsx(w, {
                    render: ({ field: d }) => {
                      const c = G("accent.darkGreen", "accent.lightGreen", i);
                      return e.jsxs(Z, {
                        role: "group",
                        flex: "1",
                        onClick: () => d.onChange(d.value ? 0 : 1),
                        variant: "outline",
                        size: "sm",
                        bg: d.value ? G("blackAlpha.50", "whiteAlpha.50", i) : void 0,
                        _hover: {},
                        _active: {},
                        _focus: {
                          boxShadow: "none"
                        },
                        px: "3",
                        children: [e.jsx(q, {
                          as: Ls,
                          color: c
                        }), e.jsx(M, {
                          lineHeight: 1,
                          ml: 1,
                          color: d.value ? c : void 0,
                          children: "Ads"
                        }), e.jsx(q, {
                          ml: 1,
                          as: ye,
                          opacity: d.value ? void 0 : .2,
                          color: d.value ? c : void 0,
                          _groupHover: {
                            opacity: 1
                          },
                          transition: "opacity 0.25s"
                        })]
                      })
                    }
                    ,
                    control: a.control,
                    name: "filters.recentPurchasedImpressions.min"
                  })]
                })]
              }), e.jsxs(te, {
                children: [e.jsx(X, {
                  as: "span",
                  flexShrink: 0,
                  children: "Liquidity:"
                }), e.jsxs(ae, {
                  size: "sm",
                  ...W((D = (R = u.filters) == null ? void 0 : R.liquidity) == null ? void 0 : D.min, r),
                  children: [e.jsx(je, {
                    children: "$"
                  }), e.jsx(w, {
                    render: ({ field: d }) => e.jsx(O, {
                      customInput: U,
                      value: d.value,
                      onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                      onBlur: d.onBlur,
                      decimalScale: 2,
                      allowNegative: !1,
                      placeholder: "Min",
                      thousandSeparator: !0
                    }),
                    control: a.control,
                    name: "filters.liquidity.min"
                  })]
                }), e.jsxs(ae, {
                  size: "sm",
                  ...W((f = (v = u.filters) == null ? void 0 : v.liquidity) == null ? void 0 : f.max, r),
                  children: [e.jsx(je, {
                    children: "$"
                  }), e.jsx(w, {
                    render: ({ field: d }) => e.jsx(O, {
                      customInput: U,
                      value: d.value,
                      onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                      onBlur: d.onBlur,
                      decimalScale: 2,
                      allowNegative: !1,
                      placeholder: "Max",
                      thousandSeparator: !0
                    }),
                    control: a.control,
                    name: "filters.liquidity.max"
                  })]
                })]
              }), e.jsxs(Fe, {
                spacing: {
                  base: 3,
                  lg: 2
                },
                align: "stretch",
                children: [e.jsxs(te, {
                  children: [e.jsx(X, {
                    as: "span",
                    flexShrink: 0,
                    children: "Market cap:"
                  }), e.jsxs(ae, {
                    size: "sm",
                    ...W((S = (T = u.filters) == null ? void 0 : T.marketCap) == null ? void 0 : S.min, r),
                    children: [e.jsx(je, {
                      children: "$"
                    }), e.jsx(w, {
                      render: ({ field: d }) => e.jsx(O, {
                        customInput: U,
                        value: d.value,
                        onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                        onBlur: d.onBlur,
                        decimalScale: 2,
                        allowNegative: !1,
                        placeholder: "Min",
                        thousandSeparator: !0
                      }),
                      control: a.control,
                      name: "filters.marketCap.min"
                    })]
                  }), e.jsxs(ae, {
                    size: "sm",
                    ...W(($ = (k = u.filters) == null ? void 0 : k.marketCap) == null ? void 0 : $.max, r),
                    children: [e.jsx(je, {
                      children: "$"
                    }), e.jsx(w, {
                      render: ({ field: d }) => e.jsx(O, {
                        customInput: U,
                        value: d.value,
                        onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                        onBlur: d.onBlur,
                        decimalScale: 2,
                        allowNegative: !1,
                        placeholder: "Max",
                        thousandSeparator: !0
                      }),
                      control: a.control,
                      name: "filters.marketCap.max"
                    })]
                  })]
                }), e.jsxs(te, {
                  children: [e.jsx(X, {
                    as: "span",
                    flexShrink: 0,
                    children: "FDV:"
                  }), e.jsxs(ae, {
                    size: "sm",
                    ...W((C = (b = u.filters) == null ? void 0 : b.fdv) == null ? void 0 : C.min, r),
                    children: [e.jsx(je, {
                      children: "$"
                    }), e.jsx(w, {
                      render: ({ field: d }) => e.jsx(O, {
                        customInput: U,
                        value: d.value,
                        onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                        onBlur: d.onBlur,
                        decimalScale: 2,
                        allowNegative: !1,
                        placeholder: "Min",
                        thousandSeparator: !0
                      }),
                      control: a.control,
                      name: "filters.fdv.min"
                    })]
                  }), e.jsxs(ae, {
                    size: "sm",
                    ...W((_ = (E = u.filters) == null ? void 0 : E.fdv) == null ? void 0 : _.max, r),
                    children: [e.jsx(je, {
                      children: "$"
                    }), e.jsx(w, {
                      render: ({ field: d }) => e.jsx(O, {
                        customInput: U,
                        value: d.value,
                        onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                        onBlur: d.onBlur,
                        decimalScale: 2,
                        allowNegative: !1,
                        placeholder: "Max",
                        thousandSeparator: !0
                      }),
                      control: a.control,
                      name: "filters.fdv.max"
                    })]
                  })]
                })]
              }), e.jsxs(te, {
                children: [e.jsx(X, {
                  as: "span",
                  flexShrink: 0,
                  children: "Pair age:"
                }), e.jsxs(ae, {
                  size: "sm",
                  ...W((se = (B = u.filters) == null ? void 0 : B.pairAge) == null ? void 0 : se.min, r),
                  children: [e.jsx(w, {
                    render: ({ field: d }) => e.jsx(O, {
                      customInput: U,
                      value: d.value,
                      onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                      onBlur: d.onBlur,
                      decimalScale: 0,
                      allowNegative: !1,
                      placeholder: "Min",
                      thousandSeparator: !0
                    }),
                    control: a.control,
                    name: "filters.pairAge.min"
                  }), e.jsx(ke, {
                    children: "hours"
                  })]
                }), e.jsxs(ae, {
                  size: "sm",
                  ...W((re = (le = u.filters) == null ? void 0 : le.pairAge) == null ? void 0 : re.max, r),
                  children: [e.jsx(w, {
                    render: ({ field: d }) => e.jsx(O, {
                      customInput: U,
                      value: d.value,
                      onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                      onBlur: d.onBlur,
                      decimalScale: 0,
                      allowNegative: !1,
                      placeholder: "Max",
                      thousandSeparator: !0
                    }),
                    control: a.control,
                    name: "filters.pairAge.max"
                  }), e.jsx(ke, {
                    children: "hours"
                  })]
                })]
              }), ["h24", "h6", "h1", "m5"].map(d => e.jsxs(Fe, {
                spacing: {
                  base: 3,
                  lg: 2
                },
                align: "stretch",
                children: [e.jsxs(te, {
                  children: [e.jsxs(X, {
                    as: "span",
                    flexShrink: 0,
                    children: [pe[d].shorthand, " txns:"]
                  }), e.jsx(w, {
                    render: ({ field: c }) => e.jsx(O, {
                      customInput: U,
                      value: c.value,
                      onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                      onBlur: c.onBlur,
                      decimalScale: 0,
                      allowNegative: !1,
                      placeholder: "Min",
                      thousandSeparator: !0,
                      ...W(c.value, r)
                    }),
                    control: a.control,
                    name: `filters.txns.${d}.min`
                  }), e.jsx(w, {
                    render: ({ field: c }) => e.jsx(O, {
                      customInput: U,
                      value: c.value,
                      onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                      onBlur: c.onBlur,
                      decimalScale: 0,
                      allowNegative: !1,
                      placeholder: "Max",
                      thousandSeparator: !0,
                      ...W(c.value, r)
                    }),
                    control: a.control,
                    name: `filters.txns.${d}.max`
                  })]
                }), e.jsxs(te, {
                  children: [e.jsxs(X, {
                    as: "span",
                    flexShrink: 0,
                    children: [pe[d].shorthand, " buys:"]
                  }), e.jsx(w, {
                    render: ({ field: c }) => e.jsx(O, {
                      customInput: U,
                      value: c.value,
                      onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                      onBlur: c.onBlur,
                      decimalScale: 0,
                      allowNegative: !1,
                      placeholder: "Min",
                      thousandSeparator: !0,
                      ...W(c.value, r)
                    }),
                    control: a.control,
                    name: `filters.buys.${d}.min`
                  }), e.jsx(w, {
                    render: ({ field: c }) => e.jsx(O, {
                      customInput: U,
                      value: c.value,
                      onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                      onBlur: c.onBlur,
                      decimalScale: 0,
                      allowNegative: !1,
                      placeholder: "Max",
                      thousandSeparator: !0,
                      ...W(c.value, r)
                    }),
                    control: a.control,
                    name: `filters.buys.${d}.max`
                  })]
                }), e.jsxs(te, {
                  children: [e.jsxs(X, {
                    as: "span",
                    flexShrink: 0,
                    children: [pe[d].shorthand, " sells:"]
                  }), e.jsx(w, {
                    render: ({ field: c }) => e.jsx(O, {
                      customInput: U,
                      value: c.value,
                      onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                      onBlur: c.onBlur,
                      decimalScale: 0,
                      allowNegative: !1,
                      placeholder: "Min",
                      thousandSeparator: !0,
                      ...W(c.value, r)
                    }),
                    control: a.control,
                    name: `filters.sells.${d}.min`
                  }), e.jsx(w, {
                    render: ({ field: c }) => e.jsx(O, {
                      customInput: U,
                      value: c.value,
                      onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                      onBlur: c.onBlur,
                      decimalScale: 0,
                      allowNegative: !1,
                      placeholder: "Max",
                      thousandSeparator: !0,
                      ...W(c.value, r)
                    }),
                    control: a.control,
                    name: `filters.sells.${d}.max`
                  })]
                }), e.jsxs(te, {
                  children: [e.jsxs(X, {
                    as: "span",
                    flexShrink: 0,
                    children: [pe[d].shorthand, " volume:"]
                  }), e.jsxs(ae, {
                    size: "sm",
                    children: [e.jsx(je, {
                      children: "$"
                    }), e.jsx(w, {
                      render: ({ field: c }) => e.jsx(O, {
                        customInput: U,
                        value: c.value,
                        onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                        onBlur: c.onBlur,
                        decimalScale: 2,
                        allowNegative: !1,
                        placeholder: "Min",
                        thousandSeparator: !0,
                        ...W(c.value, r)
                      }),
                      control: a.control,
                      name: `filters.volume.${d}.min`
                    })]
                  }), e.jsxs(ae, {
                    size: "sm",
                    children: [e.jsx(je, {
                      children: "$"
                    }), e.jsx(w, {
                      render: ({ field: c }) => e.jsx(O, {
                        customInput: U,
                        value: c.value,
                        onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                        onBlur: c.onBlur,
                        decimalScale: 2,
                        allowNegative: !1,
                        placeholder: "Max",
                        thousandSeparator: !0,
                        ...W(c.value, r)
                      }),
                      control: a.control,
                      name: `filters.volume.${d}.max`
                    })]
                  })]
                }), e.jsxs(te, {
                  children: [e.jsxs(X, {
                    as: "span",
                    flexShrink: 0,
                    children: [pe[d].shorthand, " change:"]
                  }), e.jsxs(ae, {
                    size: "sm",
                    children: [e.jsx(w, {
                      render: ({ field: c }) => e.jsx(O, {
                        customInput: U,
                        value: c.value,
                        onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                        onBlur: c.onBlur,
                        decimalScale: 2,
                        placeholder: "Min",
                        allowNegative: !0,
                        thousandSeparator: !0,
                        ...W(c.value, r)
                      }),
                      control: a.control,
                      name: `filters.priceChange.${d}.min`
                    }), e.jsx(ke, {
                      children: "%"
                    })]
                  }), e.jsxs(ae, {
                    size: "sm",
                    children: [e.jsx(w, {
                      render: ({ field: c }) => e.jsx(O, {
                        customInput: U,
                        value: c.value,
                        onValueChange: ({ floatValue: p }) => c.onChange(p ?? null),
                        onBlur: c.onBlur,
                        decimalScale: 2,
                        placeholder: "Max",
                        allowNegative: !0,
                        thousandSeparator: !0,
                        ...W(c.value, r)
                      }),
                      control: a.control,
                      name: `filters.priceChange.${d}.max`
                    }), e.jsx(ke, {
                      children: "%"
                    })]
                  })]
                })]
              }, d)), I ? e.jsxs(te, {
                children: [e.jsx(X, {
                  as: "span",
                  flexShrink: 0,
                  children: "Launchpad progress:"
                }), e.jsxs(ae, {
                  size: "sm",
                  children: [e.jsx(w, {
                    render: ({ field: d }) => e.jsx(O, {
                      customInput: U,
                      value: d.value,
                      onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                      onBlur: d.onBlur,
                      decimalScale: 2,
                      placeholder: "Min",
                      allowNegative: !0,
                      thousandSeparator: !0,
                      ...W(d.value, r)
                    }),
                    control: a.control,
                    name: "filters.launchpadProgress.min"
                  }), e.jsx(ke, {
                    children: "%"
                  })]
                }), e.jsxs(ae, {
                  size: "sm",
                  children: [e.jsx(w, {
                    render: ({ field: d }) => e.jsx(O, {
                      customInput: U,
                      value: d.value,
                      onValueChange: ({ floatValue: c }) => d.onChange(c ?? null),
                      onBlur: d.onBlur,
                      decimalScale: 2,
                      placeholder: "Max",
                      allowNegative: !0,
                      thousandSeparator: !0,
                      ...W(d.value, r)
                    }),
                    control: a.control,
                    name: "filters.launchpadProgress.max"
                  }), e.jsx(ke, {
                    children: "%"
                  })]
                })]
              }) : null, e.jsxs(te, {
                children: [e.jsx(X, {
                  as: "span",
                  flexShrink: 0,
                  children: "Labels:"
                }), e.jsx(w, {
                  render: ({ field: d }) => e.jsx(Oe, {
                    type: "text",
                    ...d,
                    placeholder: "comma separated labels",
                    ...W(d.value, r)
                  }),
                  control: a.control,
                  name: "filters.labels"
                })]
              }), e.jsxs(te, {
                children: [e.jsx(X, {
                  as: "span",
                  flexShrink: 0,
                  children: "Base Token Address Suffixes:"
                }), e.jsx(w, {
                  render: ({ field: d }) => e.jsx(Oe, {
                    type: "text",
                    ...d,
                    placeholder: "comma separated suffixes",
                    ...W(d.value, r)
                  }),
                  control: a.control,
                  name: "filters.baseTokenSuffixes"
                })]
              })]
            }), e.jsx("input", {
              type: "submit",
              hidden: !0
            })]
          })
        }), e.jsxs(ss, {
          gap: "3",
          children: [e.jsx(Z, {
            onClick: x,
            leftIcon: e.jsx(q, {
              as: ye
            }),
            colorScheme: "accent",
            children: "Apply"
          }), l && (!(s != null && s.defaultParams) || !Be(s.defaultParams, l)) && e.jsx(Z, {
            onClick: m,
            variant: "outline",
            leftIcon: e.jsx(q, {
              as: Ns
            }),
            children: s != null && s.resetToEmpty || !(s != null && s.defaultParams) ? "Reset" : "Restore defaults"
          })]
        })]
      })]
    })
  }
  , Rn = ({ customParams: l, rankFilterOptions: s, onCustomScreenerParamsChange: n }) => {
    const t = ue(Le)
      , { value: i, enable: o, disable: a } = Ms(!1)
      , h = g.useCallback(() => {
        t.track({
          event: "screenerControl:rankFilter:click"
        }),
          o()
      }
        , [t, o])
      , x = g.useCallback(r => {
        t.track({
          event: "screenerControl:rankFilter:apply"
        }),
          n == null || n(r)
      }
        , [t, n]);
    return {
      customScreenerParamsCount: l != null && l.params ? Ln({
        query: l.params,
        excludePlatforms: (s == null ? void 0 : s.disablePlatformPicker) ?? !1,
        excludeDexes: (s == null ? void 0 : s.disableDexPicker) ?? !1
      }) : 0,
      isModalOpened: i,
      openModal: h,
      closeModal: a,
      handleCustomScreenerParamsChange: x
    }
  }
  , $n = ({ customParams: l, isDisabled: s, rankFilterOptions: n, onCustomScreenerParamsChange: t }) => {
    const { isModalOpened: i, customScreenerParamsCount: o, closeModal: a, openModal: h, handleCustomScreenerParamsChange: x } = Rn({
      customParams: l,
      rankFilterOptions: n,
      onCustomScreenerParamsChange: t
    });
    return e.jsxs(e.Fragment, {
      children: [e.jsxs(Z, {
        variant: "outline",
        onClick: h,
        leftIcon: e.jsx(q, {
          as: pl
        }),
        iconSpacing: "1",
        isDisabled: s,
        size: "sm",
        children: [e.jsx(M, {
          children: "Filters"
        }), o > 0 && e.jsx(M, {
          borderRadius: "lg",
          bg: "accent.500",
          color: "white",
          fontSize: "xs",
          fontWeight: "semibold",
          px: "1.5",
          py: "0.5",
          minWidth: "20px",
          marginLeft: "2",
          children: o
        })]
      }), i && e.jsx(qn, {
        customScreenerParams: l ? l.params ?? null : null,
        options: n,
        onChange: x,
        onClose: a
      })]
    })
  }
  , gs = "desc"
  , $e = "txns"
  , zn = [{
    value: "trendingScoreM5",
    label: "Trending 5M",
    labelShort: "Trend 5M"
  }, {
    value: "trendingScoreH1",
    label: "Trending 1H",
    labelShort: "Trend 1H"
  }, {
    value: "trendingScoreH6",
    label: "Trending 6H",
    labelShort: "Trend 6H"
  }, {
    value: "trendingScoreH24",
    label: "Trending 24H",
    labelShort: "Trend 24H"
  }, {
    value: "txns",
    label: "Txns",
    labelShort: "Txns"
  }, {
    value: "buys",
    label: "Buys",
    labelShort: "Buys"
  }, {
    value: "sells",
    label: "Sells",
    labelShort: "Sells"
  }, {
    value: "volume",
    label: "Volume",
    labelShort: "Vol"
  }, {
    value: "priceChangeH24",
    label: "24H price change",
    labelShort: "24H Chg."
  }, {
    value: "priceChangeH6",
    label: "6H price change",
    labelShort: "6H Chg."
  }, {
    value: "priceChangeH1",
    label: "1H price change",
    labelShort: "1H Chg."
  }, {
    value: "priceChangeM5",
    label: "5M price change",
    labelShort: "5M Chg."
  }, {
    value: "liquidity",
    label: "Liquidity",
    labelShort: "Liq."
  }, {
    value: "marketCap",
    label: "Market Cap",
    labelShort: "MCAP"
  }, {
    value: "fdv",
    label: "FDV",
    labelShort: "FDV"
  }, {
    value: "pairAge",
    label: "Pair age",
    labelShort: "Age"
  }, {
    value: "activeBoosts",
    label: "Boosts",
    labelShort: "Boosts"
  }, {
    value: "launchpadProgress",
    label: "Progress",
    labelShort: "Progress",
    enabledVariants: ["launchpad", "launchpad-finalized"]
  }]
  , On = ({ rankBy: l, onChange: s, isDisabled: n, screenerVariant: t }) => {
    const i = g.useMemo(() => zn.filter(m => !m.enabledVariants || m.enabledVariants.includes(t)), [t])
      , o = i.find(m => m.value === ((l == null ? void 0 : l.key) ?? $e))
      , a = Ce(o)
      , h = g.useCallback(m => {
        var u;
        const r = vl.safeParse(m);
        r.success && (s == null || s({
          order: r.data,
          key: ((u = a.current) == null ? void 0 : u.value) ?? $e
        }))
      }
        , [a, s])
      , x = g.useCallback(m => {
        const r = ws(m) ? m[0] : m;
        if (!r)
          return;
        const u = Cl.safeParse(r);
        u.success && (s == null || s({
          order: (l == null ? void 0 : l.order) ?? gs,
          key: u.data
        }))
      }
        , [s, l == null ? void 0 : l.order]);
    return e.jsxs(Ts, {
      children: [e.jsx(As, {
        as: Z,
        variant: "outline",
        lineHeight: "1",
        size: "sm",
        isDisabled: n,
        children: e.jsxs(Te, {
          spacing: "1",
          children: [e.jsx(q, {
            as: gl
          }), e.jsx(M, {
            display: {
              base: "none",
              md: "block"
            },
            children: "Rank by:"
          }), e.jsxs(Te, {
            spacing: "1",
            fontWeight: "normal",
            children: [l === void 0 ? void 0 : e.jsx(q, {
              as: l.order === "asc" ? bl : fl
            }), o !== void 0 && e.jsxs(e.Fragment, {
              children: [e.jsx(M, {
                display: {
                  base: "none",
                  md: "block"
                },
                children: o.label
              }), e.jsx(M, {
                display: {
                  md: "none"
                },
                children: o.labelShort
              })]
            })]
          })]
        })
      }), e.jsx(Ds, {
        children: e.jsxs(Es, {
          zIndex: "modal",
          maxHeight: "60vh",
          overflowY: "auto",
          children: [e.jsxs(Ue, {
            defaultValue: gs,
            value: l == null ? void 0 : l.order,
            title: "Order",
            type: "radio",
            onChange: h,
            children: [e.jsx(Ee, {
              value: "desc",
              children: "Descending"
            }), e.jsx(Ee, {
              value: "asc",
              children: "Ascending"
            })]
          }), e.jsx(jl, {}), e.jsx(Ue, {
            defaultValue: $e,
            value: l == null ? void 0 : l.key,
            title: "Rank by",
            type: "radio",
            onChange: x,
            children: i.map(m => e.jsx(Ee, {
              value: m.value,
              children: m.label
            }, m.value))
          })]
        })
      })]
    })
  }
  , Un = ({ data: l, onToggleEnabled: s }) => {
    const { colorMode: n } = ge()
      , { attributes: t, listeners: i, setNodeRef: o, transform: a, transition: h, isDragging: x } = Il({
        id: l.id
      })
      , m = G("gray.50", "blue.900", n);
    return e.jsxs(P, {
      ref: o,
      position: "relative",
      display: "flex",
      alignItems: "center",
      borderWidth: 1,
      borderRadius: "md",
      opacity: l.isEnabled ? 1 : .5,
      borderColor: G("gray.100", "blue.875", n),
      backgroundColor: x ? m : G("gray.25", "blue.925", n),
      zIndex: x ? "toast" : 1,
      _hover: {
        bg: m
      },
      style: {
        transform: Sl.Transform.toString(a),
        transition: h
      },
      children: [e.jsx(gn, {
        padding: 2,
        onChange: () => s(l.id),
        isChecked: l.isEnabled,
        children: l.displayLabel ?? l.label
      }), e.jsx(M, {
        w: "100%",
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        alignSelf: "stretch",
        cursor: "move",
        pr: "2",
        _focus: {
          boxShadow: "none"
        },
        ...t,
        ...i,
        children: e.jsx(q, {
          as: kl
        })
      })]
    })
  }
  ;
function bs(l, s) {
  const n = l.filter(({ columnId: t }) => t !== "token").map(({ columnId: t, label: i, displayLabel: o }) => ({
    id: t,
    label: i,
    displayLabel: o,
    isEnabled: s ? !s.columnsHidden.includes(t) : !0
  }));
  return s && n.sort(function (t, i) {
    let o = s.columnsOrder.indexOf(t.id);
    o === -1 && (o = s.columnsOrder.length + n.indexOf(t));
    let a = s.columnsOrder.indexOf(i.id);
    return a === -1 && (a = s.columnsOrder.length + n.indexOf(i)),
      o - a
  }),
    n
}
const Vn = g.memo(({ onChange: l, onClose: s, defaultColumnsOrder: n, settings: t }) => {
  const [i, o] = g.useState(bs(n, t))
    , a = yl(is(Wl), is(Ll, {
      coordinateGetter: Hl
    }))
    , h = g.useCallback(() => {
      l({
        columnsHidden: i.filter(u => !u.isEnabled).map(u => u.id),
        columnsOrder: i.map(u => u.id)
      }),
        s()
    }
      , [i, l, s])
    , x = g.useCallback(u => {
      const { active: I, over: j } = u;
      !j || I.id === j.id || o(A => {
        const R = A.findIndex(v => v.id === I.id)
          , D = A.findIndex(v => v.id === j.id);
        return Nl([...A], R, D)
      }
      )
    }
      , [])
    , m = g.useCallback(u => {
      o(I => I.map(j => j.id !== u ? j : {
        ...j,
        isEnabled: !j.isEnabled
      }))
    }
      , [])
    , r = g.useCallback(() => {
      o(bs(n))
    }
      , [n]);
  return e.jsxs(Ge, {
    size: {
      base: "full",
      md: "2xl"
    },
    scrollBehavior: "inside",
    onClose: s,
    motionPreset: "none",
    blockScrollOnMount: !0,
    isOpen: !0,
    children: [e.jsx(Ye, {}), e.jsxs(Qe, {
      children: [e.jsx(Ke, {}), e.jsx(Je, {
        children: e.jsx(Ze, {
          size: "md",
          children: "Customize Screener"
        })
      }), e.jsx(es, {
        p: {
          base: 2,
          md: 4
        },
        children: e.jsx(P, {
          as: "form",
          onSubmit: h,
          display: "flex",
          flexDir: "column",
          gap: {
            base: 1.5,
            md: 2.5
          },
          children: e.jsx(wl, {
            sensors: a,
            collisionDetection: Ml,
            onDragEnd: x,
            modifiers: [Tl, Al],
            children: e.jsx(Dl, {
              items: i.map(({ id: u }) => u),
              strategy: El,
              children: i.map(u => e.jsx(Un, {
                data: u,
                onToggleEnabled: m
              }, u.id))
            })
          })
        })
      }), e.jsxs(ss, {
        gap: "3",
        children: [e.jsx(Z, {
          onClick: h,
          leftIcon: e.jsx(q, {
            as: ye
          }),
          colorScheme: "accent",
          children: "Apply"
        }), e.jsx(Z, {
          onClick: r,
          variant: "outline",
          leftIcon: e.jsx(q, {
            as: Ns
          }),
          children: "Reset"
        })]
      })]
    })]
  })
}
)
  , Pn = ({ onSettingsChange: l }) => {
    const s = ue(Le)
      , { value: n, enable: t, disable: i } = Ms(!1)
      , o = g.useCallback(() => {
        s.track({
          event: "screenerControl:tableSettings:click"
        }),
          t()
      }
        , [s, t])
      , a = g.useCallback(h => {
        s.track({
          event: "screenerControl:tableSettings:apply"
        }),
          l(h)
      }
        , [s, l]);
    return {
      isModalOpened: n,
      openModal: o,
      closeModal: i,
      handleSettingsChange: a
    }
  }
  , _n = ({ settings: l, defaultColumnsOrder: s, onSettingsChange: n }) => {
    const { isModalOpened: t, closeModal: i, openModal: o, handleSettingsChange: a } = Pn({
      onSettingsChange: n
    });
    return e.jsxs(e.Fragment, {
      children: [e.jsx(Z, {
        leftIcon: e.jsx(q, {
          as: Fl
        }),
        variant: "outline",
        onClick: o,
        size: "sm",
        pos: "relative",
        iconSpacing: {
          base: 1.5,
          md: 0,
          "3xl": 1.5
        },
        children: e.jsx(M, {
          display: {
            md: "none",
            "3xl": "initial"
          },
          children: "Customize"
        })
      }), t && e.jsx(Vn, {
        settings: l,
        defaultColumnsOrder: s,
        onChange: a,
        onClose: i
      })]
    })
  }
  , Bn = ({ isDisabled: l, timeframe: s, onTimeframeChange: n }) => {
    const t = ue(Le)
      , i = g.useCallback(o => {
        t.track({
          event: "screenerControl:timeframe:click"
        }),
          n(ql.parse(o))
      }
        , [t, n]);
    return e.jsxs(Ts, {
      strategy: "fixed",
      children: [e.jsxs(As, {
        as: Z,
        colorScheme: "accent",
        leftIcon: e.jsx(q, {
          as: Rl
        }),
        rightIcon: e.jsx(q, {
          as: $l
        }),
        iconSpacing: "1",
        isDisabled: l,
        size: "sm",
        children: [e.jsx(M, {
          display: {
            base: "initial",
            md: "none"
          },
          children: pe[s].shorthand
        }), e.jsx(M, {
          display: {
            base: "none",
            md: "initial"
          },
          children: pe[s].label
        })]
      }), e.jsx(Ds, {
        children: e.jsx(Es, {
          zIndex: "modal",
          ml: {
            base: 2,
            lg: 0
          },
          children: e.jsx(Ue, {
            value: s,
            onChange: i,
            children: Object.entries(pe).map(([o, a]) => e.jsx(Ee, {
              value: o,
              closeOnSelect: !0,
              children: a.label
            }, o))
          })
        })
      })]
    })
  }
  , Xn = l => e.jsx(Xe, {
    isAttached: !0,
    sx: {
      "button:not(:first-of-type)": {
        borderLeftWidth: 0
      }
    },
    ...l
  })
  , Gn = ({ isTimeframeDisabled: l, isTimeframePickerVisible: s = !0, isRankFilterDisabled: n, isFilterVisible: t, isBooleanFiltersVisible: i, isRankVisible: o, customParams: a, onCustomScreenerParamsChange: h, rankFilterOptions: x, timeframe: m, onTimeframeChange: r, onRankChange: u, children: I, defaultColumnsOrder: j, screenerSettings: A, onScreenerSettingsChange: R, onBooleanFiltersChange: D, query: v, screenerVariant: f }) => {
    const T = g.useRef(null)
      , S = g.useMemo(() => {
        var k, $, b, C, E, _, B;
        return {
          eti: ((k = v.filters) == null ? void 0 : k.enhancedTokenInfo) ?? !1,
          boosts: ((b = ($ = v.filters) == null ? void 0 : $.activeBoosts) == null ? void 0 : b.min) !== void 0 && v.filters.activeBoosts.min >= 1,
          ads: ((E = (C = v.filters) == null ? void 0 : C.recentPurchasedImpressions) == null ? void 0 : E.min) !== void 0 && v.filters.recentPurchasedImpressions.min >= 1,
          launchpad: ((B = (_ = v.filters) == null ? void 0 : _.launchpadProgress) == null ? void 0 : B.min) !== void 0 && v.filters.launchpadProgress.min >= 1
        }
      }
        , [v]);
    return e.jsx(an, {
      childRef: T,
      scrollSpeed: 1.5,
      scrollShadeBackground: Me("gray.25", "gray.950"),
      children: e.jsxs(P, {
        ref: T,
        flex: "1",
        display: "flex",
        width: "100%",
        gap: "2",
        padding: "2",
        paddingRight: "0",
        children: [s && e.jsx(P, {
          marginRight: {
            "2xl": 2
          },
          children: e.jsx(Bn, {
            isDisabled: l,
            timeframe: m,
            onTimeframeChange: r
          })
        }), I, e.jsx(Dn, {
          isVisible: i,
          isDisabled: n,
          value: S,
          onChange: D
        }), e.jsxs(P, {
          as: Xn,
          marginLeft: "auto",
          paddingLeft: {
            "2xl": 2
          },
          display: "inline-flex",
          paddingRight: "2",
          children: [o && e.jsx(On, {
            isDisabled: n,
            rankBy: v.rankBy,
            onChange: u,
            screenerVariant: f
          }), t && e.jsx($n, {
            isDisabled: n,
            customParams: a,
            rankFilterOptions: x,
            onCustomScreenerParamsChange: h
          }), e.jsx(_n, {
            settings: A,
            defaultColumnsOrder: j,
            onSettingsChange: R
          })]
        })]
      })
    })
  }
  , fs = ({ label: l, path: s, range: n, direction: t }) => e.jsxs(Ol, {
    variant: "outline",
    size: "sm",
    fontWeight: "normal",
    to: s,
    ...t === "previous" ? {
      leftIcon: e.jsx(q, {
        as: Ul
      })
    } : void 0,
    ...t === "next" ? {
      rightIcon: e.jsx(q, {
        as: Vl
      })
    } : void 0,
    children: [jn(l), " ", n[0], "-", n[1]]
  })
  , Yn = ({ label: l, currentPage: s, currentPageItemsCount: n, count: t, getPagePath: i, perPage: o = 100 }) => {
    const { search: a } = zl()
      , h = g.useMemo(() => {
        const u = new URLSearchParams(a);
        return u.sort(),
          `?${u.toString()}`
      }
        , [a])
      , x = (s - 1) * o + 1
      , m = (s - 1) * o + o
      , r = t !== void 0 ? Math.min(m, t) : m;
    return e.jsx(Ve, {
      children: e.jsxs(Pe, {
        direction: {
          base: "column",
          md: "row"
        },
        spacing: 4,
        alignItems: "center",
        justifyContent: "center",
        fontSize: "sm",
        px: 2,
        pt: 5,
        sx: {
          "a:hover": {
            textDecor: "none"
          }
        },
        alignSelf: "flex-end",
        children: [e.jsxs(X, {
          as: "span",
          children: ["Showing ", l.toLowerCase(), " ", x, "-", r, t && ` of ${ve(t)}`]
        }), s > 1 && e.jsx(fs, {
          label: l,
          path: i({
            page: s - 1,
            search: h
          }),
          range: [(s - 2) * o + 1, (s - 2) * o + o],
          direction: "previous"
        }), n === o && e.jsx(fs, {
          label: l,
          path: i({
            page: s + 1,
            search: h
          }),
          range: [s * o + 1, s * o + o],
          direction: "next"
        })]
      })
    })
  }
  , Qn = ["chainId", "dexId", "pairAddress", "baseToken.address", "baseToken.name", "baseToken.symbol", "quoteToken.symbol"];
function Kn(l) {
  var o;
  if (!l.data)
    return;
  if (!l.query)
    return l.data;
  const s = l.fields ?? Qn
    , n = l.query.toLowerCase()
    , t = (o = l.data.pairs) == null ? void 0 : o.filter(a => s.map(x => Jn(a, x)).filter(x => !!x).some(x => x.includes(n)))
    , i = Zn(t ?? []);
  return {
    ...l.data,
    pairs: t,
    stats: i
  }
}
function Jn(l, s) {
  const n = Hs(l, s);
  if (n != null)
    return `${n}`.toLocaleLowerCase()
}
function Zn(l) {
  const s = {
    h24: 0,
    h6: 0,
    h1: 0,
    m5: 0
  }
    , n = {
      h24: 0,
      h6: 0,
      h1: 0,
      m5: 0
    };
  for (const t of l)
    for (const i of Pl)
      s[i] += t.txns[i].buys + t.txns[i].sells,
        n[i] += t.volume[i] ?? 0;
  return {
    h24: {
      txns: s.h24,
      volumeUsd: n.h24
    },
    h6: {
      txns: s.h6,
      volumeUsd: n.h6
    },
    h1: {
      txns: s.h1,
      volumeUsd: n.h1
    },
    m5: {
      txns: s.m5,
      volumeUsd: n.m5
    }
  }
}
function ea(l) {
  if (!l.data)
    return;
  const s = _l(l.data.pairs, n => {
    var i, o;
    if (l.sorting.key === "token")
      return n.baseToken.symbol;
    if (l.sorting.key === "txns")
      return n.txns[l.timeframeKey].buys + n.txns[l.timeframeKey].sells || Number.NEGATIVE_INFINITY;
    if (l.sorting.key === "price")
      return n.priceUsd ? new Bl(n.priceUsd.replace(/,/g, "")).toNumber() : Number.NEGATIVE_INFINITY;
    if (l.sorting.key === "buys")
      return n.txns[l.timeframeKey].buys;
    if (l.sorting.key === "sells")
      return n.txns[l.timeframeKey].sells;
    if (l.sorting.key === "pairAge")
      return n.pairCreatedAt ? -n.pairCreatedAt : Number.POSITIVE_INFINITY;
    if (l.sorting.key === "volume")
      return n.volume[l.timeframeKey] || Number.NEGATIVE_INFINITY;
    if (l.sorting.key === "makers")
      return (i = n.makers) == null ? void 0 : i[l.timeframeKey];
    if (l.sorting.key === "liquidity")
      return ((o = n.liquidity) == null ? void 0 : o.usd) || Number.NEGATIVE_INFINITY;
    if (l.sorting.key === "priceChangeH24")
      return n.priceChange.h24 ?? Number.NEGATIVE_INFINITY;
    if (l.sorting.key === "priceChangeH6")
      return n.priceChange.h6 ?? Number.NEGATIVE_INFINITY;
    if (l.sorting.key === "priceChangeH1")
      return n.priceChange.h1 ?? Number.NEGATIVE_INFINITY;
    if (l.sorting.key === "priceChangeM5")
      return n.priceChange.m5 ?? Number.NEGATIVE_INFINITY;
    if (l.sorting.key === "launchpadProgress" && Is(n))
      return n.launchpad.progress ?? Number.NEGATIVE_INFINITY;
    const t = Hs(n, l.sorting.key);
    return t ?? Number.NEGATIVE_INFINITY
  }
    , l.sorting.order);
  return {
    ...l.data,
    pairs: s
  }
}
const sa = () => {
  const [l, s] = g.useState("");
  return {
    searchQuery: l,
    setSearchQuery: s
  }
}
  , la = {
    key: "txns",
    order: "desc"
  }
  , na = (l, s) => {
    const [n, t] = g.useState(s ?? l ?? la)
      , i = g.useCallback((o, a) => {
        t(h => o === h.key && h.order === "asc" && (s != null && s.key) && Xl.includes(s == null ? void 0 : s.key) && (s != null && s.order) ? {
          key: s == null ? void 0 : s.key,
          order: s == null ? void 0 : s.order
        } : o === h.key ? {
          key: o,
          order: a || (h.order === "desc" ? "asc" : "desc")
        } : o === "token" ? {
          key: o,
          order: a || "asc"
        } : {
          key: o,
          order: a || "desc"
        })
      }
        , [s]);
    return g.useEffect(() => {
      !(s != null && s.key) || !s.order || t({
        key: s == null ? void 0 : s.key,
        order: s == null ? void 0 : s.order
      })
    }
      , [s == null ? void 0 : s.key, s == null ? void 0 : s.order]),
    {
      sorting: n,
      setSorting: i
    }
  }
  ;
function aa(l) {
  const { config: s, defaultQuery: n, rankFilterOptions: t, initialData: i, screenerControlValue: o, onScreenerControlValueChange: a, queryStrategy: h = "replace" } = l
    , { page: x, timeframe: m } = o
    , [r, u] = g.useState(i)
    , I = g.useMemo(() => {
      var K, oe, he, be, fe, xe;
      switch (h) {
        case "replace":
          return o.query ?? n;
        case "merge":
          return o.query ? {
            rankBy: (K = o.query) != null && K.rankBy ? {
              ...n.rankBy,
              ...(oe = o.query) == null ? void 0 : oe.rankBy
            } : n.rankBy,
            filters: (he = o.query) != null && he.filters ? {
              ...n.filters,
              ...(be = o.query) == null ? void 0 : be.filters,
              moonshotProgress: {
                ...(fe = n.filters) == null ? void 0 : fe.moonshotProgress,
                ...(xe = o.query) == null ? void 0 : xe.filters.moonshotProgress
              }
            } : n.filters
          } : n
      }
    }
      , [h, n, o])
    , j = na(n == null ? void 0 : n.rankBy, I == null ? void 0 : I.rankBy)
    , A = vn({
      query: I,
      page: x,
      timeframeKey: m
    })
    , R = sa()
    , { client: D, info: v, status: f } = A
    , [T, S] = g.useState({
      page: x,
      namespace: v.namespace,
      query: v.query
    })
    , k = Ce(o)
    , $ = Ce(T)
    , b = Ce(v)
    , C = g.useMemo(() => o.query ? Be(n, o.query) === !1 : !1, [n, o.query])
    , E = g.useCallback(K => {
      a == null || a({
        ...k.current,
        ...K
      })
    }
      , [a, k])
    , _ = g.useCallback(K => {
      E({
        ...k.current,
        timeframe: K,
        page: 1
      })
    }
      , [E, k])
    , B = g.useCallback(K => {
      E({
        ...k.current,
        query: {
          ...k.current.query,
          rankBy: K
        },
        page: 1
      })
    }
      , [k, E])
    , se = g.useCallback(K => {
      E({
        ...k.current,
        page: K
      })
    }
      , [E, k])
    , le = g.useCallback(K => {
      E({
        ...k.current,
        query: K,
        page: 1
      })
    }
      , [E, k]);
  g.useEffect(() => {
    if (!D)
      return;
    const K = D.message.subscribe(oe => {
      switch (oe.type) {
        case "pairs":
          {
            u(xe => ({
              ...xe,
              schemaVersion: oe.schemaVersion,
              pairs: oe.pairs,
              pairsCount: oe.pairsCount,
              stats: oe.stats,
              page: k.current.page
            }));
            console.log(oe)
            const he = $.current.page !== k.current.page
              , be = $.current.namespace !== b.current.namespace
              , fe = $.current.query !== b.current.query;
            (he || be || fe) && S(xe => {
              let z = {};
              return he && (z = {
                ...z,
                page: k.current.page
              }),
                be && (z = {
                  ...z,
                  namespace: b.current.namespace
                }),
                fe && (z = {
                  ...z,
                  query: b.current.query
                }),
              {
                ...xe,
                ...z
              }
            }
            );
            return
          }
        case "latestBlock":
          u(he => ({
            ...he,
            schemaVersion: oe.schemaVersion,
            latestBlock: oe.latestBlock ?? void 0
          }));
          return
      }
    }
    );
    return () => K.unsubscribe()
  }
    , [D, k, $, b]);
  const { uniswapScreenerServer: re } = ue(Gl)
    , c = !r && (!r && (f === "idle" || f === "connecting")) || (!(r != null && r.stats) || !(r != null && r.pairs)) && f === "connected"
    , p = f === "connected"
    , y = !r && (f === "closed" || f === "reconnecting")
    , L = !!r && f === "reconnecting"
    , V = !!r && re.schemaVersion !== r.schemaVersion
    , Q = x > 1 || (r == null ? void 0 : r.pairsCount) !== void 0 && !!(r != null && r.pairs) && (r == null ? void 0 : r.pairsCount) > (r == null ? void 0 : r.pairs.length)
    , ne = !!r && T.namespace !== v.namespace
    , ie = !!r && T.query !== v.query
    , ee = r !== void 0 ? T.page !== x : !1
    , H = {
      isSwitchingNamespace: ne,
      isLoading: c,
      isReconnecting: L,
      isDisconnected: y,
      isSchemaOutdated: V,
      hasPagination: Q,
      isSwitchingPage: ee,
      isUpdatingFilters: ie,
      isConnected: p
    }
    , de = g.useMemo(() => ea({
      data: Kn({
        data: r,
        query: R.searchQuery
      }),
      sorting: j.sorting,
      timeframeKey: m
    }), [r, j.sorting, m, R.searchQuery]);
  return {
    config: s,
    searchQuery: R,
    data: de,
    sorting: j,
    state: H,
    rankFilterOptions: t,
    controlValue: o,
    setControlValue: E,
    setTimeframe: _,
    setPage: se,
    setQuery: le,
    setRankBy: B,
    isCustomQuery: C,
    currentQuery: I
  }
}
const $s = g.createContext({
  config: {
    screenerType: "home",
    chainId: null,
    dexId: null
  },
  data: void 0,
  rankFilterOptions: void 0,
  searchQuery: {
    searchQuery: "",
    setSearchQuery: () => { }
  },
  sorting: {
    sorting: {
      key: "txns",
      order: "desc"
    },
    setSorting: () => { }
  },
  state: {
    hasPagination: !1,
    isConnected: !1,
    isDisconnected: !1,
    isLoading: !1,
    isReconnecting: !1,
    isSchemaOutdated: !1,
    isSwitchingNamespace: !1,
    isSwitchingPage: !1,
    isUpdatingFilters: !1
  },
  setTimeframe: we,
  setControlValue: we,
  setPage: we,
  setQuery: we,
  setRankBy: we,
  currentQuery: {},
  isCustomQuery: !1,
  controlValue: {
    page: 1,
    timeframe: "h24",
    query: void 0
  }
})
  , ta = () => g.useContext($s)
  , Na = ({ children: l, defaultQuery: s, rankFilterOptions: n, screenerConfig: t, initialData: i, screenerControlValue: o, onScreenerControlValueChange: a, queryStrategy: h }) => {
    const x = aa({
      config: t,
      defaultQuery: s,
      rankFilterOptions: n,
      initialData: i,
      screenerControlValue: o,
      onScreenerControlValueChange: a,
      queryStrategy: h
    });
    return e.jsx($s.Provider, {
      value: x,
      children: l
    })
  }
  , wa = ({ customParams: l, customScreenerId: s, disableRankBy: n, disableFilter: t, disableTimeframePicker: i, heading: o, footer: a, onCustomParamsChange: h, onSort: x, onTimeframeChange: m, onRankChange: r, setQuery: u, screenerVariant: I, topOffset: j = 0, renderScreenerControl: A, connectionType: R = "url" }) => {
    var be, fe, xe;
    const D = R === "url" ? ta : sn
      , { config: { chainId: v, dexId: f, screenerType: T }, data: S, sorting: { sorting: k }, rankFilterOptions: $, state: b, controlValue: { timeframe: C, page: E }, currentQuery: _ } = D()
      , B = Ce(_)
      , se = g.useRef(null)
      , le = g.useRef(null)
      , { navWidth: re, headerHeight: d, footerHeight: c } = vs()
      , { colorMode: p } = ge()
      , y = Me("gray.25", "gray.950")
      , L = Yl()
      , V = Ql()
      , Q = Kl()
      , ne = g.useMemo(() => {
        var z;
        return {
          eti: !0,
          ads: !0,
          boosts: !0,
          launchpad: Rs(T === "launchpad" ? [f] : (z = _.filters) == null ? void 0 : z.dexIds)
        }
      }
        , [(be = _.filters) == null ? void 0 : be.dexIds, f, T])
      , ie = g.useCallback(z => {
        var Ne;
        x(z),
          (Ne = se.current) == null || Ne.scrollTo({
            top: 0,
            behavior: "smooth"
          })
      }
        , [x, se])
      , ee = g.useCallback(z => {
        var Ne;
        u({
          ...B.current,
          filters: {
            ...B.current.filters,
            enhancedTokenInfo: z.eti ? !0 : void 0,
            activeBoosts: z.boosts ? {
              min: 1
            } : void 0,
            recentPurchasedImpressions: z.ads ? {
              min: 1
            } : void 0,
            launchpadProgress: ne.launchpad ? z.launchpad ? {
              min: 1
            } : void 0 : (Ne = B.current.filters) == null ? void 0 : Ne.launchpadProgress
          }
        })
      }
        , [B, ne.launchpad, u])
      , H = g.useCallback(z => `${Jl({
        chainId: v,
        dexId: f,
        customScreenerId: s,
        page: z.page,
        timeframe: C
      })}${z.search}`, [s, f, C, v])
      , de = C && ((fe = S == null ? void 0 : S.stats) != null && fe[C]) ? {
        latestBlock: (T === "chain" || T === "dex") && (S != null && S.latestBlock) ? S.latestBlock : void 0,
        stats: S.stats[C],
        timeframeKey: C
      } : void 0
      , K = {
        "--ds-dex-screener-heading-sticky-top": (xe = le.current) != null && xe.clientHeight ? `${le.current.clientHeight}px` : "48px",
        ...Zl({
          colorMode: p
        })
      }
      , { settings: oe, setSettings: he } = kn(I, s);
    return e.jsxs(e.Fragment, {
      children: [e.jsxs(P, {
        ref: se,
        display: Q ? "none" : "block",
        w: {
          base: "100vw",
          lg: `calc(100vw - ${re}px)`
        },
        h: {
          base: `calc(100vh - ${j}px - ${d}px - ${c}px)`,
          lg: `calc(100vh - ${j}px - ${c}px)`
        },
        overflow: "auto",
        bg: y,
        sx: K,
        children: [b.isLoading && e.jsx(en, {
          topOffset: j
        }), b.isDisconnected && e.jsx(mn, {
          topOffset: j
        }), b.isReconnecting && e.jsx(un, {
          delay: 1e4,
          children: e.jsx(rn, {})
        }), b.isSchemaOutdated && e.jsx(cn, {
          topOffset: j
        }), S && !b.isSchemaOutdated && S.stats && S.pairs && e.jsxs(e.Fragment, {
          children: [o, e.jsx(tn, {
            variant: "screener",
            containerProps: {
              paddingLeft: 2,
              paddingRight: 2,
              paddingTop: 2,
              position: "sticky",
              left: 0,
              width: "100%"
            }
          }), de && e.jsx(Cn, {
            containerProps: {
              position: "sticky",
              left: 0,
              width: "100%",
              paddingLeft: 2,
              paddingRight: 2,
              paddingTop: 2
            },
            ...de
          }), e.jsx(P, {
            position: "sticky",
            top: "0",
            left: "0",
            ref: le,
            zIndex: "banner",
            background: y,
            children: e.jsx(Gn, {
              isTimeframeDisabled: b.isLoading || b.isUpdatingFilters || b.isSwitchingNamespace || b.isSwitchingPage || b.isDisconnected,
              isRankFilterDisabled: b.isLoading || b.isUpdatingFilters || b.isSwitchingNamespace || b.isSwitchingPage || b.isDisconnected,
              isBooleanFiltersVisible: ne,
              query: _,
              onBooleanFiltersChange: ee,
              isFilterVisible: t !== !0,
              isRankVisible: n !== !0,
              isTimeframePickerVisible: i !== !0,
              timeframe: C,
              onTimeframeChange: m,
              onRankChange: r,
              onCustomScreenerParamsChange: h,
              customParams: l,
              rankFilterOptions: $,
              defaultColumnsOrder: Se[I],
              screenerSettings: oe,
              onScreenerSettingsChange: he,
              screenerVariant: I,
              children: A && A()
            })
          }), e.jsx(Mn, {
            isLoading: b.isLoading || b.isSwitchingNamespace || b.isUpdatingFilters,
            platformId: v,
            dexId: f,
            screenerType: T,
            timeframeKey: C,
            latestScreenerTimeframeKey: C,
            screenerVariant: I,
            screenerPairs: S.pairs,
            page: E,
            isSwitchingPage: b.isSwitchingPage,
            sorting: k,
            onSort: ie,
            settings: oe,
            customScreenerId: s
          }), !b.isLoading && a, b.hasPagination && !b.isLoading && !b.isUpdatingFilters && !b.isSwitchingNamespace && !b.isSwitchingPage ? e.jsx(Yn, {
            label: "pairs",
            currentPage: E,
            currentPageItemsCount: S.pairs.length,
            count: S.pairsCount,
            getPagePath: H
          }) : null, e.jsx(P, {
            pb: {
              base: "90px",
              lg: 0
            },
            mb: {
              base: "90px",
              lg: `${c + 60}px`
            }
          })]
        })]
      }), L && e.jsx(dn, {
        chainId: L.platformId,
        dexId: L.dexId,
        pairAddress: L.pairAddress,
        screenerPairs: S == null ? void 0 : S.pairs,
        onClose: () => V()
      })]
    })
  }
  ;
export { Ve as A, wa as D, Na as a, Ln as g, ta as u };
