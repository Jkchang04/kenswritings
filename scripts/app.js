(function () {
  const writings = [...(window.TESTIMONY_WRITINGS || [])].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  const homeView = document.querySelector("#home-view");
  const readerView = document.querySelector("#reader-view");
  const writingList = document.querySelector("#writing-list");
  const featuredWriting = document.querySelector("#featured-writing");
  const latestNote = document.querySelector("#latest-note");
  const year = document.querySelector("#year");
  const copyLink = document.querySelector("#copy-link");

  const dateFormatter = new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  function formatDate(date) {
    return dateFormatter.format(new Date(`${date}T12:00:00`));
  }

  function createTag(tag) {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    return span;
  }

  function createMeta(piece) {
    const meta = document.createElement("div");
    meta.className = "featured-meta";
    meta.append(formatDate(piece.date), " / ", piece.readingTime);
    return meta;
  }

  function createWritingCard(piece) {
    const article = document.createElement("article");
    article.className = "writing-card";

    const link = document.createElement("a");
    link.className = "card-link";
    link.href = `#piece/${piece.slug}`;

    const date = document.createElement("div");
    date.className = "date-line";
    date.textContent = `${formatDate(piece.date)} / ${piece.readingTime}`;

    const title = document.createElement("h3");
    title.textContent = piece.title;

    const summary = document.createElement("p");
    summary.textContent = piece.summary;

    link.append(date, title, summary);

    const bottom = document.createElement("div");
    bottom.className = "card-bottom";
    const tags = document.createElement("div");
    tags.className = "tags";
    piece.tags.forEach((tag) => tags.append(createTag(tag)));
    bottom.append(tags);

    article.append(link, bottom);
    return article;
  }

  function renderHome() {
    const featured = writings.find((piece) => piece.featured) || writings[0];

    writingList.replaceChildren(...writings.map(createWritingCard));

    if (featured) {
      latestNote.textContent = `Latest: ${featured.title} / ${formatDate(
        featured.date,
      )}`;

      const card = document.createElement("article");
      card.className = "featured-card";

      const content = document.createElement("div");
      content.className = "featured-content";

      const eyebrow = document.createElement("p");
      eyebrow.className = "eyebrow";
      eyebrow.textContent = "Featured";

      const title = document.createElement("h3");
      title.textContent = featured.title;

      const summary = document.createElement("p");
      summary.textContent = featured.summary;

      content.append(eyebrow, title, summary, createMeta(featured));

      const panel = document.createElement("div");
      panel.className = "featured-panel";
      const panelText = document.createElement("p");
      panelText.textContent =
        "A place to pause with the newest reflection before moving through the full archive.";
      const link = document.createElement("a");
      link.className = "button button-primary";
      link.href = `#piece/${featured.slug}`;
      link.textContent = "Read Featured";
      panel.append(panelText, link);

      card.append(content, panel);
      featuredWriting.replaceChildren(card);
    }
  }

  function renderReader(piece) {
    document.querySelector("#piece-kicker").textContent = "Testimony";
    document.querySelector("#piece-title").textContent = piece.title;

    const pieceMeta = document.querySelector("#piece-meta");
    pieceMeta.replaceChildren(
      document.createTextNode(formatDate(piece.date)),
      document.createTextNode(piece.readingTime),
    );

    const pieceBody = document.querySelector("#piece-body");
    pieceBody.replaceChildren(
      ...piece.content.map((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        return p;
      }),
    );

    const morePieces = writings.filter((item) => item.slug !== piece.slug);
    document.querySelector("#more-list").replaceChildren(
      ...morePieces.map((item) => {
        const link = document.createElement("a");
        link.className = "more-link";
        link.href = `#piece/${item.slug}`;

        const title = document.createElement("strong");
        title.textContent = item.title;

        const date = document.createElement("span");
        date.textContent = formatDate(item.date);

        link.append(title, date);
        return link;
      }),
    );
  }

  function setView() {
    const match = window.location.hash.match(/^#piece\/([a-z0-9-]+)$/);
    const slug = match ? match[1] : "";
    const piece = writings.find((item) => item.slug === slug);

    if (piece) {
      renderReader(piece);
      homeView.classList.add("is-hidden");
      readerView.classList.remove("is-hidden");
      document.body.classList.add("reader-open");
      document.title = `${piece.title} | Testimony Writings`;
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    homeView.classList.remove("is-hidden");
    readerView.classList.add("is-hidden");
    document.body.classList.remove("reader-open");
    document.title = "Testimony Writings";

    if (window.location.hash === "#writings" || window.location.hash === "#about") {
      window.requestAnimationFrame(() => {
        document
          .querySelector(window.location.hash)
          .scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function copyCurrentLink() {
    const link = window.location.href;
    const resetText = () => {
      window.setTimeout(() => {
        copyLink.textContent = "Copy Link";
      }, 1800);
    };

    if (navigator.clipboard) {
      navigator.clipboard.writeText(link).then(() => {
        copyLink.textContent = "Copied";
        resetText();
      });
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = link;
    document.body.append(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
    copyLink.textContent = "Copied";
    resetText();
  }

  year.textContent = new Date().getFullYear();
  renderHome();
  setView();
  window.addEventListener("hashchange", setView);
  copyLink.addEventListener("click", copyCurrentLink);
})();
