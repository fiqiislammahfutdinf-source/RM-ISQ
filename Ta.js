/* ======================================================
   ISQ SMART CULINARY INTELLIGENCE
   FINAL TA.js
   JavaScript + jQuery + DOM + AJAX API
====================================================== */

$(document).ready(function () {

  /* ================= PRELOADER ================= */
  $(window).on("load", function () {
    $("#preloader").fadeOut(800);
  });

  /* ================= SMOOTH SCROLL ================= */
  $("#btnExplore, #btnScroll").on("click", function () {
    $("html, body").animate({
      scrollTop: $("#explore").offset().top - 80
    }, 1000);
  });

  /* ================= NAVBAR EFFECT ================= */
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 50) {
      $(".isq-navbar").addClass("nav-scrolled");
    } else {
      $(".isq-navbar").removeClass("nav-scrolled");
    }
  });

  /* ================= REVEAL ON SCROLL ================= */
  function revealOnScroll() {
    $(".reveal").each(function () {
      let winH = $(window).height();
      let elTop = $(this).offset().top;
      let scTop = $(window).scrollTop();

      if (elTop < scTop + winH - 100) {
        $(this).addClass("active");
      }
    });
  }

  $(window).on("scroll", revealOnScroll);
  revealOnScroll();

});

/* ======================================================
   GLOBAL SMART MENU SEARCH (LIVE API)
====================================================== */

$("#searchInput").on("keyup", function () {
  let keyword = $(this).val().trim();

  if (keyword.length < 2) {
    $("#searchResult").empty();
    return;
  }

  $("#searchResult").html(`
    <div class="col-12 text-center">
      <div class="spinner-gold"></div>
      <p class="mt-3">Searching global culinary data...</p>
    </div>
  `);

  $.ajax({
    url: `https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`,
    method: "GET",
    success: function (res) {
      $("#searchResult").empty();

      if (!res.meals) {
        $("#searchResult").html(`
          <div class="col-12 text-center text-muted">
            No global dish found for "${keyword}"
          </div>
        `);
        return;
      }

      res.meals.slice(0, 9).forEach((meal, i) => {
        let card = `
          <div class="col-md-4">
            <div class="menu-card animate-search" style="animation-delay:${i * 0.1}s">
              <div class="menu-image">
                <img src="${meal.strMealThumb}">
              </div>
              <div class="menu-content">
                <span class="menu-category">${meal.strArea}</span>
                <h5>${meal.strMeal}</h5>
                <p>${meal.strCategory}</p>
              </div>
            </div>
          </div>
        `;
        $("#searchResult").append(card);
      });
    },
    error: function () {
      $("#searchResult").html(`
        <div class="col-12 text-center text-danger">
          Failed to fetch global menu data
        </div>
      `);
    }
  });
});

/* ======================================================
   INVENTORY INTELLIGENCE SYSTEM
====================================================== */

let inventoryData = [];

$("#addItem").on("click", function () {
  let name = $("#itemName").val().trim();
  let stock = $("#itemStock").val().trim();
  let unit = $("#itemUnit").val().trim();

  if (name === "" || stock === "" || unit === "") {
    alert("⚠️ Semua field inventory wajib diisi!");
    return;
  }

  inventoryData.push({ name, stock, unit });

  $("#itemName").val("");
  $("#itemStock").val("");
  $("#itemUnit").val("");

  renderInventory();
});

function renderInventory() {
  $("#inventoryList").empty();

  inventoryData.forEach((item, index) => {
    $("#inventoryList").append(`
      <tr class="fade-row">
        <td>${item.name}</td>
        <td>${item.stock}</td>
        <td>${item.unit}</td>
        <td>
          <button class="btn btn-sm btn-danger delete-item" data-index="${index}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `);
  });
}

$(document).on("click", ".delete-item", function () {
  let index = $(this).data("index");
  inventoryData.splice(index, 1);
  renderInventory();
});

/* ======================================================
   LIVE API – RANDOM GLOBAL CULINARY DATA
====================================================== */

$("#loadApi").on("click", function () {

  $("#apiResult").html(`
    <div class="col-12 text-center">
      <div class="spinner-gold"></div>
      <p class="mt-3">Fetching new culinary intelligence...</p>
    </div>
  `);

  $("#apiResult").empty();

  for (let i = 0; i < 6; i++) {
    $.ajax({
      url: "https://www.themealdb.com/api/json/v1/1/random.php",
      method: "GET",
      success: function (res) {
        let meal = res.meals[0];

        let card = `
          <div class="col-md-4">
            <div class="api-card animate-api">
              <div class="api-img">
                <img src="${meal.strMealThumb}">
              </div>
              <div class="api-body">
                <span class="api-region">${meal.strArea}</span>
                <h5>${meal.strMeal}</h5>
                <p>${meal.strCategory}</p>
              </div>
            </div>
          </div>
        `;

        $("#apiResult").append(card);
      }
    });
  }
});
