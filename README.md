# Twin Flames package builder

The build your own package tool for twinflamesphotofilm.com.

Files: config.js (client prices and copy), engine.js (totals), builder.js (the interface), builder.css (styles scoped to .tfb).

dist/tfb.min.js is the one file the site loads: styles, config, engine and builder combined and minified. It is served through jsDelivr from a tagged release, for example:
https://cdn.jsdelivr.net/gh/savannabanana22/twin-flames-builder@v1.0.2/dist/tfb.min.js
