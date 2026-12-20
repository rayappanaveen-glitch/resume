// Save form data and display it on the Resume and Bio-Data pages.
$(function () {
  const saved = localStorage.getItem("studentProfile");

  if ($("#detailsForm").length) {
    if (saved) {
      const data = JSON.parse(saved);
      Object.keys(data).forEach(function (key) {
        $('#detailsForm [name="' + key + '"]').val(data[key]);
      });
    }

    $("#detailsForm").on("submit", function (event) {
      event.preventDefault();
      const profile = {};
      $(this).serializeArray().forEach(function (item) {
        profile[item.name] = item.value.trim();
      });
      localStorage.setItem("studentProfile", JSON.stringify(profile));
      $("#message").text("Details saved successfully! Open the Resume or Bio-Data page.");
    });
  }

  const profile = saved ? JSON.parse(saved) : null;
  if (!profile) return;

  const value = (key) => escapeHtml(profile[key] || "Not provided");
  const row = (label, key) => `<div class="detail-row"><strong>${label}:</strong> ${value(key)}</div>`;

  if ($("#resumeContent").length) {
    $("#resumeContent").html(`
      <h1>${value("name")}</h1>
      <p class="contact-line">${value("email")} &nbsp; | &nbsp; ${value("phone")}</p>
      <h2>Career Objective</h2><p>${value("objective")}</p>
      <h2>Education</h2>
      ${row("Course / Degree", "degree")}
      ${row("College", "college")}
      ${row("University", "university")}
      ${row("Graduation Year", "year")}
      <p>${value("education")}</p>
      <h2>Technical Skills</h2><p>${value("skills")}</p>
      <h2>Projects</h2><p>${value("projects")}</p>
      <h2>Hobbies</h2><p>${value("hobbies")}</p>
      <h2>Address</h2><p>${value("address")}</p>
    `);
  }

  if ($("#bioContent").length) {
    $("#bioContent").html(`
      <h1>Bio-Data</h1>
      <h2>Personal Details</h2>
      ${row("Full Name", "name")}
      ${row("Date of Birth", "dob")}
      ${row("Gender", "gender")}
      ${row("Nationality", "nationality")}
      ${row("Phone Number", "phone")}
      ${row("Email Address", "email")}
      ${row("Address", "address")}
      <h2>Educational Details</h2>
      ${row("Course / Degree", "degree")}
      ${row("College", "college")}
      ${row("University", "university")}
      ${row("Graduation Year", "year")}
      <p>${value("education")}</p>
      <h2>Other Information</h2>
      ${row("Skills", "skills")}
      ${row("Hobbies", "hobbies")}
    `);
  }
});

function escapeHtml(input) {
  return String(input).replace(/[&<>"']/g, function (char) {
    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char];
  });
}
