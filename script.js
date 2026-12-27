$(function () {
  if (localStorage.getItem("dark") === "yes") $("body").addClass("dark");
  $("#theme").on("click", function () {
    $("body").toggleClass("dark");
    localStorage.setItem("dark", $("body").hasClass("dark") ? "yes" : "no");
  });
  $("h2").on("click", function () {
    $(this).next().slideToggle();
  });
  var hour = new Date().getHours();
  $("#greet").text(hour < 12 ? "Good morning!" : "Welcome!");
});
