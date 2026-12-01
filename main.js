// members.js のデータからメンバー一覧を表示する
(function () {
  var data = window.NXSR_MEMBERS || {};

  function render(listId, people, placeholder) {
    var ul = document.getElementById(listId);
    if (!ul) return;
    ul.textContent = "";
    if (!people || people.length === 0) {
      var li = document.createElement("li");
      li.className = "todo";
      li.textContent = placeholder;
      ul.appendChild(li);
      return;
    }
    people.forEach(function (p) {
      var li = document.createElement("li");
      li.className = "member";

      var head = document.createElement("div");
      head.className = "member-head";
      var name = document.createElement("span");
      name.className = "member-name";
      name.textContent = p.name;
      var role = document.createElement("span");
      role.className = "member-role";
      role.textContent = p.role || "";
      head.appendChild(name);
      head.appendChild(role);
      li.appendChild(head);

      if (p.comment) {
        var c = document.createElement("p");
        c.className = "member-comment";
        c.textContent = p.comment;
        li.appendChild(c);
      }

      var links = document.createElement("div");
      links.className = "member-links";
      if (p.x) {
        var a = document.createElement("a");
        a.href = "https://x.com/" + encodeURIComponent(p.x);
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "@" + p.x;
        links.appendChild(a);
      }
      if (p.stream) {
        var s = document.createElement("a");
        s.href = p.stream;
        s.target = "_blank";
        s.rel = "noopener";
        s.textContent = "配信";
        links.appendChild(s);
      }
      if (links.childNodes.length) li.appendChild(links);

      ul.appendChild(li);
    });
  }

  render("members-players", data.players, "[選手名]");
  render("members-creators", data.creators, "[クリエイター名]");
})();
