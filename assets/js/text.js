// Fills every element that has data-text="<path>" with the three language
// spans taken from SITE_DATA (data.js), e.g. data-text="pujas.2.label".
// Loaded after data.js and BEFORE custom.js, so the spans already exist when
// custom.js shows the chosen language.
(function () {
    document.querySelectorAll("[data-text]").forEach(function (el) {
        var entry = el.getAttribute("data-text").split(".").reduce(function (node, key) {
            return node == null ? node : node[key];
        }, SITE_DATA);

        if (!entry) {
            return;
        }

        // data-line="first" | "last" shows one line of a "\n" text. A text with no
        // "\n" (the Hindi and Gujarati intro word) goes entirely in the last line.
        var line = el.getAttribute("data-line");
        function pick(text) {
            if (!line) {
                return text;
            }
            var parts = text.split("\n");
            var last = parts.pop().trim();
            return line === "last" ? last : parts.join(" ").trim();
        }

        el.innerHTML =
            '<span class="english">' + pick(entry.english) + "</span>" +
            '<span class="hindi">' + pick(entry.hindi) + "</span>" +
            '<span class="gujrati">' + pick(entry.gujrati) + "</span>";
    });
})();
