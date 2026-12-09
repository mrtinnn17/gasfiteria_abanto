/** @type {import('tailwindcss').Config} */
module.exports = {
  "content": [
    "./index.html"
  ],
  "darkMode": "class",
  "theme": {
    "extend": {
      "colors": {
        "secondary": "#835500",
        "on-background": "#1b1c1c",
        "on-tertiary-container": "#7ba2f2",
        "on-secondary-fixed-variant": "#633f00",
        "outline-variant": "#c3c6cf",
        "surface-container-high": "#eae7e7",
        "surface": "#fcf9f8",
        "surface-tint": "#436084",
        "on-tertiary-fixed-variant": "#12448f",
        "emergency-red": "#D13131",
        "inverse-primary": "#abc9f2",
        "error": "#ba1a1a",
        "on-surface-variant": "#43474e",
        "surface-container-highest": "#e4e2e1",
        "tertiary-fixed": "#d8e2ff",
        "secondary-fixed": "#ffddb4",
        "on-primary-fixed": "#001c37",
        "on-primary": "#ffffff",
        "background": "#fcf9f8",
        "on-primary-fixed-variant": "#2a486b",
        "primary-fixed-dim": "#abc9f2",
        "on-error-container": "#93000a",
        "secondary-fixed-dim": "#ffb955",
        "secondary-container": "#feae2c",
        "surface-gray": "#F8FAFC",
        "on-secondary": "#ffffff",
        "surface-container-lowest": "#ffffff",
        "on-secondary-container": "#6b4500",
        "on-secondary-fixed": "#291800",
        "tertiary-fixed-dim": "#aec6ff",
        "on-primary-container": "#87a4cc",
        "surface-container": "#f0eded",
        "error-container": "#ffdad6",
        "inverse-on-surface": "#f3f0f0",
        "primary": "#002444",
        "surface-variant": "#e4e2e1",
        "deep-navy": "#102A43",
        "tertiary-container": "#00367b",
        "on-tertiary-fixed": "#001a42",
        "on-error": "#ffffff",
        "on-surface": "#1b1c1c",
        "inverse-surface": "#303030",
        "on-tertiary": "#ffffff",
        "tertiary": "#002152",
        "surface-container-low": "#f6f3f2",
        "primary-fixed": "#d2e4ff",
        "surface-dim": "#dcd9d9",
        "surface-bright": "#fcf9f8",
        "primary-container": "#1a3a5c",
        "outline": "#73777f"
      },
      "borderRadius": {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      "spacing": {
        "base": "8px",
        "margin-mobile": "16px",
        "gutter": "24px",
        "container-max": "1200px",
        "margin-desktop": "64px"
      },
      "fontFamily": {
        "label-bold": [
          "Montserrat", "sans-serif"
        ],
        "body-md": [
          "Open Sans", "sans-serif"
        ],
        "headline-lg": [
          "Montserrat", "sans-serif"
        ],
        "headline-xl": [
          "Montserrat", "sans-serif"
        ],
        "label-sm": [
          "Open Sans", "sans-serif"
        ],
        "body-lg": [
          "Open Sans", "sans-serif"
        ],
        "headline-lg-mobile": [
          "Montserrat", "sans-serif"
        ],
        "headline-md": [
          "Montserrat", "sans-serif"
        ]
      },
      "fontSize": {
        "label-bold": [
          "14px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0.05em",
            "fontWeight": "700"
          }
        ],
        "body-md": [
          "16px",
          {
            "lineHeight": "24px",
            "fontWeight": "400"
          }
        ],
        "headline-lg": [
          "32px",
          {
            "lineHeight": "40px",
            "fontWeight": "700"
          }
        ],
        "headline-xl": [
          "48px",
          {
            "lineHeight": "56px",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ],
        "label-sm": [
          "12px",
          {
            "lineHeight": "16px",
            "fontWeight": "600"
          }
        ],
        "body-lg": [
          "18px",
          {
            "lineHeight": "28px",
            "fontWeight": "400"
          }
        ],
        "headline-lg-mobile": [
          "28px",
          {
            "lineHeight": "36px",
            "fontWeight": "700"
          }
        ],
        "headline-md": [
          "24px",
          {
            "lineHeight": "32px",
            "fontWeight": "600"
          }
        ]
      }
    }
  },
  "plugins": [require("@tailwindcss/forms")]
};
