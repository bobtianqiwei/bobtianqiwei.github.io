// vision/export/export.js developed by Bob Tianqi Wei
(function () {
  var controls = document.getElementById("export-controls");
  var articleSelect = document.getElementById("article");
  var frame = document.getElementById("export-frame");
  var generateButton = controls.querySelector(".export-generate");
  var progress = document.getElementById("export-progress");
  var results = document.getElementById("export-results");
  var resultGrid = document.getElementById("export-grid");
  var resultCount = document.getElementById("export-count");
  var downloadAllButton = document.getElementById("download-all");
  var coverOption = controls.elements.includeCover;
  var coverTitleSize = controls.elements.coverTitleSize;
  var fields = Array.from(controls.querySelectorAll("input[name], select[name]"));
  var settingsKey = "vision-export-settings";
  var generatedFiles = [];

  function restoreSettings() {
    try {
      var saved = JSON.parse(localStorage.getItem(settingsKey)) || {};
      fields.forEach(function (field) {
        var value = saved[field.name];
        if (field.type === "checkbox") {
          if (typeof value === "boolean") field.checked = value;
        } else if (field.type === "radio") {
          if (field.value === value) field.checked = true;
        } else if (field.type === "number" && typeof value === "string") {
          var defaultValue = field.value;
          field.value = value;
          if (!field.checkValidity()) field.value = defaultValue;
        } else if (field.type === "select-one" && Array.from(field.options).some(function (option) {
          return option.value === value;
        })) {
          field.value = value;
        }
      });
    } catch (error) {
      // The export form still works if browser storage is unavailable.
    }
  }

  function saveSettings() {
    var saved = {};
    fields.forEach(function (field) {
      if (field.type === "radio" && !field.checked) return;
      saved[field.name] = field.type === "checkbox" ? field.checked : field.value;
    });
    try {
      localStorage.setItem(settingsKey, JSON.stringify(saved));
    } catch (error) {
      // Generating images does not require browser storage.
    }
  }

  function updateCoverControls() {
    coverTitleSize.disabled = !coverOption.checked;
  }
  restoreSettings();
  coverOption.addEventListener("change", updateCoverControls);
  controls.addEventListener("change", saveSettings);
  updateCoverControls();

  function wait(milliseconds) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, milliseconds);
    });
  }

  function loadArticle(url) {
    return new Promise(function (resolve, reject) {
      var timeout = window.setTimeout(function () {
        reject(new Error("The article took too long to load."));
      }, 15000);

      frame.onload = function () {
        window.clearTimeout(timeout);
        resolve();
      };
      frame.src = url + "?export=" + Date.now();
    });
  }

  function loadImageRenderer(articleDocument) {
    return new Promise(function (resolve, reject) {
      var script = articleDocument.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js";
      script.onload = function () {
        var render = articleDocument.defaultView.html2canvas;
        if (render) resolve(render);
        else reject(new Error("The image renderer did not initialize."));
      };
      script.onerror = function () {
        reject(new Error("The image renderer could not load. Please try again."));
      };
      articleDocument.head.appendChild(script);
    });
  }

  function splitImageGroup(node) {
    var grid = node.querySelector(".vision-reflection-placeholder-grid");
    var items = grid ? Array.from(grid.querySelectorAll(":scope > .vision-reflection-image-item")) : [];

    if (items.length < 2) {
      return [node.cloneNode(true)];
    }

    return items.map(function (item) {
      var figure = node.cloneNode(false);
      var singleGrid = grid.cloneNode(false);

      singleGrid.className = singleGrid.className.replace(/vision-reflection-placeholder-grid-[123]/g, "");
      singleGrid.classList.add("vision-reflection-placeholder-grid-1");
      singleGrid.appendChild(item.cloneNode(true));
      figure.appendChild(singleGrid);
      return figure;
    });
  }

  async function waitForImages(articleDocument, sections) {
    var images = sections.flatMap(function (section) {
      return Array.from(section.querySelectorAll("img"));
    });

    images.forEach(function (image) {
      image.loading = "eager";
    });

    await Promise.all(images.map(function (image) {
      if (image.complete) {
        return Promise.resolve();
      }

      return new Promise(function (resolve) {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      });
    }));

    if (articleDocument.fonts) {
      await Promise.race([articleDocument.fonts.ready, wait(2000)]);
    }
  }

  async function buildCover(articleDocument, sourceHeader, titleSize) {
    var imageMeta = articleDocument.querySelector('meta[property="og:image"]');
    if (!imageMeta?.content) return null;

    var cover = sourceHeader.cloneNode(true);
    cover.classList.add("xhs-cover");
    cover.querySelector("[data-reflection-title]").style.fontSize = titleSize + "px";
    var date = frame.contentWindow.VISION_REFLECTION_CONTENT?.date;
    if (date) cover.querySelector("[data-reflection-subtitle]").textContent = date;

    var image = articleDocument.createElement("img");
    var coverUrl = new URL(imageMeta.content, articleDocument.baseURI);
    var siteHosts = ["bobtianqiwei.com", "bobtianqiwei.github.io"];
    image.src = siteHosts.includes(coverUrl.hostname)
      ? coverUrl.pathname + coverUrl.search : coverUrl.href;
    image.alt = articleDocument.querySelector('meta[property="og:image:alt"]')?.content || "";
    await image.decode();
    cover.appendChild(image);
    return cover;
  }

  function splitParagraph(paragraph, flow, availableHeight, segmenter) {
    var doc = paragraph.ownerDocument;
    var range = doc.createRange();
    var walker = doc.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
    var cuts = [];
    for (var node = walker.nextNode(); node; node = walker.nextNode()) {
      for (var part of segmenter.segment(node.data)) {
        cuts.push([node, part.index + part.segment.length]);
      }
    }

    var probe = paragraph.cloneNode(false);
    paragraph.replaceWith(probe);
    var low = 0;
    var high = cuts.length - 1;
    var fitted = null;
    while (low <= high) {
      var middle = Math.floor((low + high) / 2);
      range.selectNodeContents(paragraph);
      range.setEnd(...cuts[middle]);
      probe.replaceChildren(range.cloneContents());
      if (flow.offsetHeight <= availableHeight) {
        fitted = cuts[middle];
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
    probe.remove();
    if (!fitted) return null;

    range.selectNodeContents(paragraph);
    range.setEnd(...fitted);
    var first = paragraph.cloneNode(false);
    first.appendChild(range.cloneContents());
    range.selectNodeContents(paragraph);
    range.setStart(...fitted);
    var rest = paragraph.cloneNode(false);
    rest.appendChild(range.cloneContents());
    return [first, rest];
  }

  async function paginate(theme, language, titleSize, keepParagraphs, height, bodySize) {
    var articleDocument = frame.contentDocument;
    var languageButton = articleDocument.querySelector('[data-language="' + language + '"]');

    if (!languageButton) {
      throw new Error("This article is unavailable in the selected language.");
    }

    languageButton.click();
    articleDocument.documentElement.dataset.theme = theme;
    articleDocument.documentElement.lang = language;

    var activeSections = Array.from(articleDocument.querySelectorAll('[data-reflection-language="' + language + '"]:not([hidden])'));
    var sourceHeader = articleDocument.querySelector(".vision-reflection-shell > header");
    var sourceDivider = articleDocument.querySelector(".vision-reflection-shell > .vision-reflection-divider");

    if (!activeSections.length || !sourceHeader) {
      throw new Error("The Vision article layout could not be found.");
    }

    var cover = titleSize === null ? null : await buildCover(articleDocument, sourceHeader, titleSize);
    await waitForImages(articleDocument, activeSections);

    var landscape = height === 270;
    var topSpace = landscape ? 24 : 32;
    var bottomSpace = landscape ? 28 : 36;
    var contentHeight = height - topSpace - bottomSpace;
    var style = articleDocument.createElement("style");
    style.textContent = [
      "html,body{width:360px!important;height:" + height + "px!important;margin:0!important;overflow:hidden!important;background:var(--theme-bg)!important;}",
      ".xhs-page{position:relative;width:360px;height:" + height + "px;padding:" + topSpace + "px 20px " + bottomSpace + "px;box-sizing:border-box;overflow:hidden;background:var(--theme-bg);color:var(--theme-text);}",
      ".xhs-page-content{height:" + contentHeight + "px;overflow:hidden;}",
      ".xhs-flow.vision-reflection-section{display:flow-root;width:320px;margin:0;}",
      '.xhs-flow[lang="en"],.xhs-flow[lang="en"] *{font-family:"Open Sans",sans-serif!important;letter-spacing:normal!important;word-spacing:normal!important;}',
      '.xhs-flow[lang="en"] :is(h1,h2,h3),.xhs-flow[lang="en"] :is(h1,h2,h3) *{font-family:Montserrat,sans-serif!important;}',
      ".xhs-page .xhs-flow p,.xhs-page .xhs-flow li,.xhs-page .xhs-flow td{font-size:" + bodySize + "px;}",
      ".xhs-page-footer{position:absolute;inset:auto 20px 13px;display:flex;justify-content:space-between;color:var(--theme-muted);font-family:Montserrat,sans-serif;font-size:9px;font-weight:400;white-space:nowrap;}",
      ".xhs-page-number{letter-spacing:.08em;}",
      ".xhs-page .xhs-flow,.xhs-page .xhs-flow *{animation:none!important;transition:none!important;}",
      ".xhs-page .page-fade-item{opacity:1!important;transform:none!important;}",
      ".xhs-flow img{max-height:" + Math.min(460, contentHeight - 44) + "px;object-fit:contain;}",
      ".xhs-cover{display:grid;grid-template-rows:auto auto minmax(0,1fr);justify-items:center;align-items:center;height:" + contentHeight + "px;box-sizing:border-box;text-align:center;gap:10px;padding:12px 0 18px;}",
      ".xhs-cover h1{line-height:1.2;}",
      ".xhs-cover img{display:block;width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;}",
      landscape ? ".xhs-cover{grid-template:1fr 1fr / minmax(0,1fr) minmax(0,1fr);padding:0;}.xhs-cover h1{align-self:end;overflow-wrap:anywhere;}.xhs-cover [data-reflection-subtitle]{align-self:start;}.xhs-cover img{grid-column:2;grid-row:1 / -1;}" : "",
      ".vision-reflection-related,.all-works-section,.footer-wrap,#navigation{display:none!important;}"
    ].join("");
    articleDocument.head.appendChild(style);

    var blocks = activeSections.flatMap(function (section) {
      return Array.from(section.children).flatMap(function (child) {
        return child.matches(".vision-reflection-placeholder-group")
          ? splitImageGroup(child) : [child.cloneNode(true)];
      });
    });

    articleDocument.body.innerHTML = "";
    var pages = articleDocument.createElement("main");
    pages.className = "xhs-pages";
    articleDocument.body.appendChild(pages);

    var page = articleDocument.createElement("section");
    var content = articleDocument.createElement("div");
    var flow = articleDocument.createElement("div");

    page.className = "xhs-page";
    content.className = "xhs-page-content";
    flow.className = "xhs-flow vision-reflection-section is-language-active";
    flow.dataset.reflectionLanguage = language;
    flow.lang = language;
    content.appendChild(flow);
    page.appendChild(content);
    pages.appendChild(page);

    if (!cover) {
      blocks.unshift(sourceHeader.cloneNode(true));
      if (sourceDivider) blocks.splice(1, 0, sourceDivider.cloneNode(true));
    }

    var pageBlocks = cover ? [[cover]] : [];
    var availableHeight = content.clientHeight;
    var segmenter = keepParagraphs ? null : new Intl.Segmenter(language, { granularity: "word" });
    function finishPage() {
      pageBlocks.push(Array.from(flow.children));
      flow.replaceChildren();
    }

    blocks.forEach(function (block) {
      while (block) {
        var previous = flow.lastElementChild;
        flow.appendChild(block);
        if (flow.offsetHeight <= availableHeight) return;

        if (segmenter && block.matches("p")) {
          var split = splitParagraph(block, flow, availableHeight, segmenter);
          if (split) {
            flow.appendChild(split[0]);
            finishPage();
            block = split[1].textContent.trim() ? split[1] : null;
            continue;
          }
        }

        block.remove();
        if (!previous) {
          throw new Error(block.matches("p")
            ? "A paragraph is too tall. Reduce the body size or allow paragraphs to split."
            : "A content block is too tall for this image format.");
        }
        var heading = previous.previousElementSibling && previous.matches("h2, h3") ? previous : null;
        if (heading) heading.remove();
        finishPage();
        if (heading) flow.appendChild(heading);
      }
    });
    if (flow.children.length) finishPage();

    var footer = articleDocument.createElement("footer");
    footer.className = "xhs-page-footer";
    var address = articleDocument.createElement("span");
    address.textContent = "bobwei.top/vision";
    var pageNumber = articleDocument.createElement("span");
    pageNumber.className = "xhs-page-number";
    footer.append(address, pageNumber);
    page.appendChild(footer);

    return {
      flow: flow,
      page: page,
      blocks: pageBlocks,
      pageNumber: pageNumber
    };
  }

  function canvasToBlob(canvas) {
    return new Promise(function (resolve) {
      canvas.toBlob(resolve, "image/png");
    });
  }

  function addResult(file, index) {
    var card = document.createElement("article");
    var image = document.createElement("img");
    var meta = document.createElement("div");
    var number = document.createElement("span");
    var download = document.createElement("a");

    card.className = "export-card";
    meta.className = "export-card-meta";
    image.src = file.url;
    image.alt = "Exported page " + (index + 1);
    number.textContent = String(index + 1).padStart(2, "0");
    download.href = file.url;
    download.download = file.name;
    download.textContent = "DOWNLOAD";
    meta.appendChild(number);
    meta.appendChild(download);
    card.appendChild(image);
    card.appendChild(meta);
    resultGrid.appendChild(card);
  }

  function clearResults() {
    generatedFiles.forEach(function (file) {
      URL.revokeObjectURL(file.url);
    });
    generatedFiles = [];
    resultGrid.innerHTML = "";
    results.hidden = true;
  }

  controls.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearResults();
    generateButton.disabled = true;
    progress.textContent = "LOADING ARTICLE";

    try {
      var theme = controls.elements.theme.value;
      var language = controls.elements.language.value;
      var height = Number(controls.elements.imageHeight.value);
      var bodySize = controls.elements.bodySize.valueAsNumber;
      var titleSize = coverOption.checked ? coverTitleSize.valueAsNumber : null;
      var keepParagraphs = controls.elements.keepParagraphs.checked;
      var slug = articleSelect.value.split("/").filter(Boolean).pop();
      if (language === "en") slug += "-en";
      frame.style.height = height + "px";
      await loadArticle(articleSelect.value);
      var renderImage = await loadImageRenderer(frame.contentDocument);
      var layout = await paginate(theme, language, titleSize, keepParagraphs, height, bodySize);

      var pageCount = layout.blocks.length;
      for (var index = 0; index < pageCount; index += 1) {
        progress.textContent = "GENERATING " + (index + 1) + " / " + pageCount;
        layout.flow.replaceChildren.apply(layout.flow, layout.blocks[index]);
        layout.pageNumber.textContent = (index + 1) + " / " + pageCount;
        var canvas = await renderImage(layout.page, {
          backgroundColor: theme === "dark" ? "#141414" : "#ffffff",
          logging: false,
          scale: 3,
          useCORS: true,
          width: 360,
          height: height,
          windowWidth: 360,
          windowHeight: height
        });
        var blob = await canvasToBlob(canvas);
        var filename = slug + "-" + String(index + 1).padStart(2, "0") + ".png";
        var file = { name: filename, blob: blob, url: URL.createObjectURL(blob) };

        generatedFiles.push(file);
        addResult(file, index);
      }

      resultCount.textContent = pageCount + " IMAGES · 1080 × " + height * 3;
      results.hidden = false;
      progress.textContent = "READY";
    } catch (error) {
      progress.textContent = error.message.toUpperCase();
    } finally {
      generateButton.disabled = false;
    }
  });

  downloadAllButton.addEventListener("click", async function () {
    if (!generatedFiles.length) {
      return;
    }

    downloadAllButton.disabled = true;
    downloadAllButton.textContent = "PREPARING";

    try {
      var archive = new window.JSZip();
      generatedFiles.forEach(function (file) {
        archive.file(file.name, file.blob);
      });
      var blob = await archive.generateAsync({ type: "blob" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      var slug = generatedFiles[0].name.replace(/-\d+\.png$/, "");

      link.href = url;
      link.download = slug + "-xiaohongshu.zip";
      link.click();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    } finally {
      downloadAllButton.disabled = false;
      downloadAllButton.textContent = "DOWNLOAD ALL";
    }
  });
})();
