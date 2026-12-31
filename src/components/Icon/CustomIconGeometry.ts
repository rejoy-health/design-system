// Source: Magic Patterns shared/rejoy-design-system/components/Icon/index.tsx
// Source SVG SHA-256 pins (verified Dec 31, 2026):
// rejoy-introduction b534a8702b2bce84880bccdd638d4c1e041f0b133340897316eaddb0033c67ae
// rejoy-therapist 7d2a506975c4a345b3e874478c8fa814978caba53c722fe00f7ecfeeaf27d6b3
// rejoy-waiting-room ec56d23043b3668f7813535a11d82cf99feb0bb16b1586fc279933997bffc66f
// rejoy-calendar-reschedule ecc780aec1d1a959d094144961d97189ac8da55dff856617ab1d38687ed93fe8
// rejoy-addendum 2159ef7189fe2f52fa3725f8d09ea7fbda909d67ab9161987d820f8e1ada0121
// rejoy-signed-note 5b087334c9a6cf6d3f7de386c5e5f23afbdad305b8e63e9fd56c1d60950a6e64
// rejoy-private-conversation bbf93f80c7be74e20f80c540940a829fa868f21b542824698a480eac4f092232
// rejoy-redacted a87b768fe51a24aaffb95ca86851a321eaa12d2e5a8d465281a0833f6e7a1d86
// rejoy-consent-withdrawn 2609e7d0d7ba4b26750a93e135e6d6fda1386159315c1e1928e3b8ca4a6f6d6b
// rejoy-urgent-support ca9aefb455d6bf508fb0d6866909b13d0a7a16bfcf928760b03eadf32debd307
// rejoy-ai-draft bd222f0fa735a77bbbe916dce9b7e4304426d2c12e831276940ef878e215d15e
// rejoy-joy-assistance f51943e2fd7a08527537ca8e2fab95ce6554c8104a85890c19660fd695fd1bb7
// rejoy-joy-unavailable a6ed45b39047dc4c74231cacf572fbb0d893e01640a6f31cd12f68f2fa9fdfc2
// rejoy-reflection b7d1ad403296b3095d7f79cf3d72f1cb7d7082829e30e75f289aca68d368fe8d
// rejoy-breathing fe2d93b687f475427fb4ba0e031a8c9f11b36013b21b525993b5e350923a4deb
// rejoy-energy 7252a24ca286d9a59d86b3893df648c45672c0128a3b3898a6802465be5accfa
// rejoy-mood ec3ed59c6dfc7d9e0a08588d556c0d0fa52c185342ed392e9352c373e9164e15
// rejoy-grounding 15e55ecbef87b066069347c6edfc9c4f528fde944e6c1d6a6cc15f1def5fa6f3
// rejoy-unread-message ba848a116ae8c36a152019c9e665cef09176e136719b98515ba3548266b466d1
// rejoy-request-conversation 02debdd80858eb76b2fd5e7c5845aaa3a170ba5fb0eb46c4dd51afeb52e06eac
// Exact, vetted source geometry from the Re:Joy light icon collection in Magic Patterns.
// Geometry only; strokes are resolved from the caller's semantic color token.
type CustomShape =
  | { kind: 'path'; d: string }
  | { kind: 'circle'; cx: string; cy: string; r: string }
  | { kind: 'rect'; x: string; y: string; width: string; height: string; rx: string }

export const CUSTOM_ICON_GEOMETRY = {
  "rejoy-introduction": [
    {
      "kind": "circle",
      "cx": "6",
      "cy": "6",
      "r": "2.5"
    },
    {
      "kind": "circle",
      "cx": "18",
      "cy": "6",
      "r": "2.5"
    },
    {
      "kind": "path",
      "d": "M1 19v-2a5 5 0 0 1 10 0M13 17a5 5 0 0 1 10 0v2M9 21h6M12 18v4"
    }
  ],
  "rejoy-therapist": [
    {
      "kind": "circle",
      "cx": "12",
      "cy": "6",
      "r": "3"
    },
    {
      "kind": "path",
      "d": "M4 21v-2a8 8 0 0 1 16 0v2M8 15l4 3 4-3"
    }
  ],
  "rejoy-waiting-room": [
    {
      "kind": "path",
      "d": "M3 21V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M1 21h8M7 10v2"
    },
    {
      "kind": "circle",
      "cx": "17",
      "cy": "17",
      "r": "5"
    },
    {
      "kind": "path",
      "d": "M17 14v3h2"
    }
  ],
  "rejoy-calendar-reschedule": [
    {
      "kind": "path",
      "d": "M7 2v4M16 2v4M3 9h17M10 21H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v3"
    },
    {
      "kind": "path",
      "d": "M13 16a4 4 0 0 1 7-2l1 1M21 12v3h-3M21 18a4 4 0 0 1-7 2l-1-1M13 22v-3h3"
    }
  ],
  "rejoy-addendum": [
    {
      "kind": "path",
      "d": "M14 3H6a3 3 0 0 0-3 3v13a2 2 0 0 0 2 2h6M14 3v6h6l-6-6ZM20 9v3M7 12h6M7 16h3M18 14v8M14 18h8"
    }
  ],
  "rejoy-signed-note": [
    {
      "kind": "path",
      "d": "M14 3H6a3 3 0 0 0-3 3v13a2 2 0 0 0 2 2h6M14 3v6h6l-6-6ZM20 9v3M7 12h6M7 16h3M14 18l3 3 5-6"
    }
  ],
  "rejoy-private-conversation": [
    {
      "kind": "path",
      "d": "M21 9V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v15l5-3h2M7 8h6"
    },
    {
      "kind": "rect",
      "x": "13",
      "y": "16",
      "width": "9",
      "height": "6",
      "rx": "1"
    },
    {
      "kind": "path",
      "d": "M15 16v-3a2.5 2.5 0 0 1 5 0v3"
    }
  ],
  "rejoy-redacted": [
    {
      "kind": "path",
      "d": "M14 3H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9l-6-6ZM14 3v6h6M8 17h5"
    },
    {
      "kind": "rect",
      "x": "7",
      "y": "12",
      "width": "10",
      "height": "2",
      "rx": "1"
    }
  ],
  "rejoy-consent-withdrawn": [
    {
      "kind": "path",
      "d": "M12 3c-2.6 2-5 2.8-8 3v6c0 4.7 3.6 7.4 8 9 4.4-1.6 8-4.3 8-9V6c-3-.2-5.4-1-8-3Z"
    },
    {
      "kind": "path",
      "d": "m9 10 6 6M15 10l-6 6"
    }
  ],
  "rejoy-urgent-support": [
    {
      "kind": "circle",
      "cx": "12",
      "cy": "12",
      "r": "9"
    },
    {
      "kind": "circle",
      "cx": "12",
      "cy": "12",
      "r": "4"
    },
    {
      "kind": "path",
      "d": "m5.6 5.6 3.6 3.6m5.6 5.6 3.6 3.6M18.4 5.6l-3.6 3.6m-5.6 5.6-3.6 3.6"
    },
    {
      "kind": "path",
      "d": "M12 10v2"
    },
    {
      "kind": "circle",
      "cx": "12",
      "cy": "14",
      "r": "0.4"
    }
  ],
  "rejoy-ai-draft": [
    {
      "kind": "path",
      "d": "M14 3H6a3 3 0 0 0-3 3v13a2 2 0 0 0 2 2h6M14 3v6h6l-6-6ZM7 12h4M7 16h3M22 16a5 5 0 1 0 0 3M19.5 17a2.5 2.5 0 1 0 0 1.5"
    }
  ],
  "rejoy-joy-assistance": [
    {
      "kind": "path",
      "d": "M19.4 6.9A9 9 0 1 0 21 12M16.9 8.6A6 6 0 1 0 18 12"
    },
    {
      "kind": "circle",
      "cx": "12",
      "cy": "12",
      "r": "1.1"
    }
  ],
  "rejoy-joy-unavailable": [
    {
      "kind": "path",
      "d": "m3 3 18 18M9 3.5A9 9 0 0 1 21 12M3.5 9A9 9 0 0 0 15 20.5M12 6a6 6 0 0 1 6 6M6 12a6 6 0 0 0 6 6"
    }
  ],
  "rejoy-reflection": [
    {
      "kind": "path",
      "d": "M12 3a9 9 0 0 0 0 18M12 6a6 6 0 0 0 0 12M16 3v18M20 7v10"
    }
  ],
  "rejoy-breathing": [
    {
      "kind": "path",
      "d": "M12 2A10 10 0 0 0 12 22M12 6a6 6 0 0 0 0 12M15 7c4 1 4 9 0 10M17 3c7 3 7 15 0 18"
    }
  ],
  "rejoy-energy": [
    {
      "kind": "path",
      "d": "M19.4 6.9A9 9 0 1 0 21 12M13 5l-5 8h5l-2 6 6-9h-5l1-5Z"
    }
  ],
  "rejoy-mood": [
    {
      "kind": "path",
      "d": "M19.4 6.9A9 9 0 1 0 21 12M8 15c2 2 6 2 8 0"
    },
    {
      "kind": "circle",
      "cx": "8",
      "cy": "10",
      "r": "0.6"
    },
    {
      "kind": "circle",
      "cx": "16",
      "cy": "10",
      "r": "0.6"
    }
  ],
  "rejoy-grounding": [
    {
      "kind": "path",
      "d": "M12 3v9M8 8l4 4 4-4M3 18c5-4 13-4 18 0M5 22c4-3 10-3 14 0"
    }
  ],
  "rejoy-unread-message": [
    {
      "kind": "path",
      "d": "M21 10v6a3 3 0 0 1-3 3H9l-6 3V6a3 3 0 0 1 3-3h8M7 9h5M7 13h9"
    },
    {
      "kind": "circle",
      "cx": "20",
      "cy": "4",
      "r": "3"
    }
  ],
  "rejoy-request-conversation": [
    {
      "kind": "path",
      "d": "M15 19H9l-6 3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4M7 8h9M7 12h4M18 13v9M14 17.5h8"
    }
  ]
} as const satisfies Record<string, readonly CustomShape[]>

export type CustomIconName = keyof typeof CUSTOM_ICON_GEOMETRY
export const CUSTOM_ICON_NAMES = Object.keys(CUSTOM_ICON_GEOMETRY) as CustomIconName[]

export function isCustomIconName(name: string): name is CustomIconName {
  return Object.prototype.hasOwnProperty.call(CUSTOM_ICON_GEOMETRY, name)
}
