$(document).ready(function () {
  // Display the current year in the footer.
  $("#year").text(new Date().getFullYear());

  // Smoothly highlight navigation links when clicked.
  $("nav a").on("click", function () {
    $("nav a").removeClass("active");
    $(this).addClass("active");
  });

  // Print the current page or save it as a PDF.
  $("#printBtn").on("click", function () {
    window.print();
  });

  // Small welcome effect on the home page.
  $(".hero-card").hide().fadeIn(650);
});
