/* صدای مخاطبان هنرستان نوشیروانی ۴۱۳
   نسخه اختصاصی بر پایه ویجت آخرین نظرات بلاگفا
   دریافت اطلاعات همچنان از BlogComments و مسیر داخلی /comments/ انجام می‌شود.
*/
(function () {
  "use strict";

  const script = document.currentScript;
  if (!script) return;

  const requestedCount = Math.min(
    30,
    Math.max(1, Number(script.getAttribute("data-comments")) || 5)
  );
  const blogId = script.getAttribute("data-blog") || "";
  const theme = script.getAttribute("data-theme") || "light";
  const title = script.getAttribute("data-title") || "صدای مخاطبان هنرستان";
  const schoolName = script.getAttribute("data-school") || "هنرستان فنی نوشیروانی ۴۱۳ بابل";

  const style = `
    .nosh-comments, .nosh-comments * { box-sizing:border-box; }
    .nosh-comments {
      --nc-bg:#fff; --nc-card:#fff; --nc-border:#e1e8f0;
      --nc-text:#263445; --nc-muted:#718096; --nc-primary:#075da5;
      --nc-soft:#edf5fc; --nc-shadow:0 8px 26px rgba(7,45,82,.07);
      direction:rtl; width:100%; max-width:100%; margin:18px auto;
      overflow:hidden; color:var(--nc-text); background:var(--nc-bg);
      border:1px solid var(--nc-border); border-radius:15px;
      box-shadow:var(--nc-shadow); text-align:right;
      font-family:Tahoma, Arial, sans-serif; line-height:1.9;
    }
    .nosh-comments[data-theme="dark"] {
      --nc-bg:#17212d; --nc-card:#1d2a38; --nc-border:#344456;
      --nc-text:#edf3f9; --nc-muted:#aab8c7; --nc-primary:#72b8f2;
      --nc-soft:#263b50; --nc-shadow:0 8px 26px rgba(0,0,0,.18);
    }
    .nosh-comments__head {
      display:flex; align-items:center; gap:12px; padding:16px 18px;
      background:linear-gradient(110deg,var(--nc-soft),var(--nc-bg));
      border-bottom:1px solid var(--nc-border);
    }
    .nosh-comments__icon {
      width:43px; height:43px; flex:0 0 43px; display:grid;
      place-items:center; color:#fff; background:#075da5;
      border-radius:13px; box-shadow:0 4px 12px rgba(7,93,165,.2);
    }
    .nosh-comments__icon svg { width:23px; height:23px; }
    .nosh-comments__heading { min-width:0; }
    .nosh-comments__title { margin:0; color:var(--nc-text); font-size:15px; font-weight:800; }
    .nosh-comments__school { color:var(--nc-muted); font-size:11px; margin-top:1px; }
    .nosh-comments__count {
      margin-right:auto; white-space:nowrap; padding:3px 9px;
      border-radius:20px; color:var(--nc-primary); background:var(--nc-bg);
      border:1px solid var(--nc-border); font-size:11px;
    }
    .nosh-comments__loading,.nosh-comments__empty,.nosh-comments__error {
      padding:25px 15px; text-align:center; color:var(--nc-muted); font-size:13px;
    }
    .nosh-comments__loading:after {
      content:""; display:inline-block; width:12px; height:12px;
      margin-right:8px; vertical-align:-2px; border:2px solid var(--nc-border);
      border-top-color:var(--nc-primary); border-radius:50%;
      animation:noshSpin .8s linear infinite;
    }
    @keyframes noshSpin { to { transform:rotate(360deg); } }
    .nosh-comment {
      display:flex; align-items:flex-start; gap:11px; padding:15px 16px;
      border-bottom:1px solid var(--nc-border);
      animation:noshFade .35s ease both;
    }
    .nosh-comment:last-child { border-bottom:0; }
    @keyframes noshFade { from {opacity:0;transform:translateY(5px)} to {opacity:1;transform:none} }
    .nosh-comment__avatar {
      flex:0 0 39px; width:39px; height:39px; display:grid; place-items:center;
      border-radius:12px; color:#fff; font-size:16px; font-weight:800;
      background:linear-gradient(135deg,#075da5,#42a5df);
      box-shadow:0 3px 9px rgba(7,93,165,.16);
    }
    .nosh-comment__main { min-width:0; flex:1; }
    .nosh-comment__meta { display:flex; flex-wrap:wrap; align-items:center; gap:4px 7px; font-size:12px; }
    .nosh-comment__author { color:var(--nc-text); font-weight:800; }
    .nosh-comment__in { color:var(--nc-muted); }
    .nosh-comment__post { color:var(--nc-primary)!important; text-decoration:none!important; font-weight:700; }
    .nosh-comment__post:hover { text-decoration:underline!important; }
    .nosh-comment__date { display:block; margin:3px 0 7px; color:var(--nc-muted); font-size:10px; }
    .nosh-comment__body { color:var(--nc-text); font-size:12px; line-height:2; overflow-wrap:anywhere; }
    .nosh-comment__body img { max-width:100%; height:auto; }
    .nosh-comment__body .reply {
      position:relative; max-width:100%; margin-top:10px; padding:9px 12px;
      border-right:3px solid var(--nc-primary); border-radius:8px;
      background:var(--nc-soft);
    }
    .nosh-comments__foot {
      padding:10px 15px; text-align:center; border-top:1px solid var(--nc-border);
      color:var(--nc-muted); font-size:10px;
    }
    @media(max-width:480px) {
      .nosh-comments { border-radius:12px; }
      .nosh-comments__head { padding:13px; }
      .nosh-comment { padding:13px 11px; gap:9px; }
      .nosh-comment__avatar { width:35px; height:35px; flex-basis:35px; }
      .nosh-comments__title { font-size:14px; }
    }
  `;

  const root = document.createElement("section");
  root.className = "nosh-comments";
  root.setAttribute("dir", "rtl");
  root.setAttribute("lang", "fa");
  root.setAttribute("data-theme", theme === "dark" ? "dark" : "light");

  const styleElement = document.createElement("style");
  styleElement.textContent = style;
  const icon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.8A2.8 2.8 0 0 1 6.8 3h10.4A2.8 2.8 0 0 1 20 5.8v7.4a2.8 2.8 0 0 1-2.8 2.8h-4.1l-3.8 3.1c-.6.5-1.5.1-1.5-.7V16h-1A2.8 2.8 0 0 1 4 13.2V5.8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 8h8M8 11.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

  root.innerHTML =
    '<div class="nosh-comments__head">' +
      '<div class="nosh-comments__icon">' + icon + '</div>' +
      '<div class="nosh-comments__heading"><h3 class="nosh-comments__title"></h3>' +
      '<div class="nosh-comments__school"></div></div>' +
      '<span class="nosh-comments__count"></span>' +
    '</div><div class="nosh-comments__list"><div class="nosh-comments__loading">در حال دریافت دیدگاه‌ها...</div></div>' +
    '<div class="nosh-comments__foot">دیدگاه‌های ثبت‌شده در مطالب هنرستان</div>';

  root.querySelector(".nosh-comments__title").textContent = title;
  root.querySelector(".nosh-comments__school").textContent = schoolName;
  root.querySelector(".nosh-comments__count").textContent = "آخرین " + requestedCount + " دیدگاه";

  script.parentNode.insertBefore(styleElement, script);
  script.parentNode.insertBefore(root, script);

  const list = root.querySelector(".nosh-comments__list");

  function firstLetter(authorElement) {
    const text = authorElement ? authorElement.textContent.trim() : "";
    return text ? text.charAt(0) : "؟";
  }

  function makeComment(postId, pageDocument) {
    const boxes = pageDocument.querySelectorAll(".box");
    const commentBox = boxes.length ? boxes[boxes.length - 1] : null;
    if (!commentBox) return null;

    const author = commentBox.querySelector(".author");
    const date = commentBox.querySelector(".date");
    const body = commentBox.querySelector(".body");
    const postHeading = pageDocument.querySelector("#header");
    const postTitle = postHeading ? postHeading.textContent.trim() : "مشاهده مطلب";

    const item = document.createElement("article");
    item.className = "nosh-comment";

    const avatar = document.createElement("div");
    avatar.className = "nosh-comment__avatar";
    avatar.textContent = firstLetter(author);

    const main = document.createElement("div");
    main.className = "nosh-comment__main";

    const meta = document.createElement("div");
    meta.className = "nosh-comment__meta";

    const authorName = document.createElement("span");
    authorName.className = "nosh-comment__author";
    if (author) authorName.innerHTML = author.innerHTML;
    else authorName.textContent = "کاربر";

    const inText = document.createElement("span");
    inText.className = "nosh-comment__in";
    inText.textContent = "در مطلب";

    const postLink = document.createElement("a");
    postLink.className = "nosh-comment__post";
    postLink.href = "/post/" + encodeURIComponent(postId);
    postLink.textContent = postTitle;

    const dateText = document.createElement("time");
    dateText.className = "nosh-comment__date";
    dateText.textContent = date ? date.textContent.trim() : "";

    const content = document.createElement("div");
    content.className = "nosh-comment__body";
    if (body) content.innerHTML = body.innerHTML;

    meta.append(authorName, inText, postLink);
    main.append(meta, dateText, content);
    item.append(avatar, main);
    return item;
  }

  async function getLatestComment(postId) {
    try {
      const url = "/comments/?blogid=" + encodeURIComponent(blogId) +
        "&postid=" + encodeURIComponent(postId);
      const response = await fetch(url, { credentials: "same-origin" });
      if (!response.ok) return null;

      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const lastPageLink = doc.querySelector('#navbar a[title="صفحه آخر"]');

      if (lastPageLink) {
        const href = lastPageLink.getAttribute("href") || "";
        const match = href.match(/[?&]p=(\d+)/);
        if (match) {
          const lastUrl = "/comments/?blogid=" + encodeURIComponent(blogId) +
            "&postid=" + encodeURIComponent(postId) + "&p=" + match[1];
          const lastResponse = await fetch(lastUrl, { credentials: "same-origin" });
          if (!lastResponse.ok) return null;
          const lastHtml = await lastResponse.text();
          const lastDoc = new DOMParser().parseFromString(lastHtml, "text/html");
          return makeComment(postId, lastDoc);
        }
      }
      return makeComment(postId, doc);
    } catch (error) {
      return null;
    }
  }

  async function init() {
    if (typeof BlogComments === "undefined" || !Array.isArray(BlogComments)) {
      list.innerHTML = '<div class="nosh-comments__error">فهرست مطالب بلاگفا (BlogComments) در این صفحه در دسترس نیست.</div>';
      return;
    }

    let added = 0;
    for (let index = 0; index < BlogComments.length && added < requestedCount; index += 2) {
      const postId = BlogComments[index];
      if (postId == null) continue;
      const comment = await getLatestComment(postId);
      if (comment) {
        list.appendChild(comment);
        added++;
      }
    }

    if (!added) {
      list.innerHTML = '<div class="nosh-comments__empty">هنوز دیدگاهی برای نمایش وجود ندارد.</div>';
    }
    root.querySelector(".nosh-comments__count").textContent =
      added ? "نمایش " + added + " دیدگاه" : "بدون دیدگاه";
  }

  init();
})();
