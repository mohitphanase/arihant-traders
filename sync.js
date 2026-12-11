(function () {
  var DB_URL = "https://arihant-traders-d474e-default-rtdb.asia-southeast1.firebasedatabase.app";
  if (!DB_URL || DB_URL.indexOf("http") !== 0) return;
  DB_URL = DB_URL.replace(/\/+$/, "");

  var rawSet = Storage.prototype.setItem;
  var syncing = false;

  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (!syncing && (k === "inv" || k === "sales")) {
      fetch(DB_URL + "/" + k + ".json", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: v
      }).catch(function () {});
    }
  };

  function pull(k) {
    return fetch(DB_URL + "/" + k + ".json")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!Array.isArray(data)) return false;
        var next = JSON.stringify(data);
        if (localStorage.getItem(k) === next) return false;
        syncing = true;
        rawSet.call(localStorage, k, next);
        syncing = false;
        return true;
      })
      .catch(function () { return false; });
  }

  function syncNow() {
    Promise.all([pull("inv"), pull("sales")]).then(function (changed) {
      if (!changed[0] && !changed[1]) return;
      if (typeof reloadInv === "function") reloadInv();
      if (typeof reloadSales === "function") reloadSales();
      if (typeof render === "function" && typeof reloadSales !== "function") {
        try {
          if (typeof inv !== "undefined") inv = JSON.parse(localStorage.getItem("inv") || "[]");
          render();
        } catch (e) {}
      }
    });
  }

  syncNow();
  window.addEventListener("focus", syncNow);
  setInterval(syncNow, 10000);
})();