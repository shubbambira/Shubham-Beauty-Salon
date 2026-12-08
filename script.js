// Shubham Beauty Salon - Interactive UI Behaviors

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Hamburger Navigation Toggle
  var navToggle = document.getElementById("navToggle");
  var primaryNav = document.getElementById("primaryNav");
  var navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var currentlyOpen = primaryNav.classList.contains("is-open");
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  // 2. Services & Rate Card Category Filtering
  var filterButtons = document.querySelectorAll(".filter-btn");
  var serviceRows = document.querySelectorAll("#rateTable tbody tr");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var selectedCategory = button.getAttribute("data-filter");

      // Update active button state
      filterButtons.forEach(function (btn) {
        var isCurrent = btn === button;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });

      // Filter table rows by category
      serviceRows.forEach(function (row) {
        var rowCategory = row.getAttribute("data-category");
        var shouldShow = selectedCategory === "all" || rowCategory === selectedCategory;
        row.hidden = !shouldShow;
      });
    });
  });

  // 3. Appointment / Slot Inquiry Form Validation & WhatsApp Redirect
  var slotForm = document.getElementById("slotForm");
  var nameInput = document.getElementById("customerName");
  var phoneInput = document.getElementById("mobileNumber");
  var serviceSelect = document.getElementById("serviceSelect");
  var daySelect = document.getElementById("preferredDay");
  var timeSelect = document.getElementById("preferredTime");
  var formError = document.getElementById("formError");
  var formConfirmation = document.getElementById("formConfirmation");

  function showError(message, fieldToFocus) {
    formConfirmation.hidden = true;
    formConfirmation.textContent = "";
    formError.textContent = message;
    formError.hidden = false;
    if (fieldToFocus) {
      fieldToFocus.focus();
    }
  }

  function renderConfirmation(details, whatsappUrl) {
    formError.hidden = true;
    formError.textContent = "";
    formConfirmation.textContent = "";

    var heading = document.createElement("p");
    var strongHeading = document.createElement("strong");
    strongHeading.textContent = "Slot inquiry prepared for WhatsApp.";
    heading.appendChild(strongHeading);

    var summaryIntro = document.createElement("p");
    summaryIntro.textContent = "Your inquiry details:";

    var list = document.createElement("ul");
    list.className = "summary-list";

    var items = [
      "Name: " + details.name,
      "Mobile: " + details.phone,
      "Service: " + details.service,
      "Preferred Day: " + details.day,
      "Preferred Time: " + details.time
    ];

    items.forEach(function (itemText) {
      var li = document.createElement("li");
      li.textContent = itemText;
      list.appendChild(li);
    });

    var linkParagraph = document.createElement("p");
    var waLink = document.createElement("a");
    waLink.href = whatsappUrl;
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLink.className = "inline-link";
    waLink.textContent = "Open WhatsApp message if it did not open automatically";
    linkParagraph.appendChild(waLink);

    formConfirmation.appendChild(heading);
    formConfirmation.appendChild(summaryIntro);
    formConfirmation.appendChild(list);
    formConfirmation.appendChild(linkParagraph);
    formConfirmation.hidden = false;
  }

  if (slotForm) {
    slotForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var customerName = nameInput.value.trim();
      var cleanedPhone = phoneInput.value.replace(/[\s-]+/g, "").trim();
      var selectedService = serviceSelect.value;
      var selectedDay = daySelect.value;
      var selectedTime = timeSelect.value;

      if (!customerName) {
        showError("Please enter your name.", nameInput);
        return;
      }

      if (!/^\d{10}$/.test(cleanedPhone)) {
        showError("Please enter a valid 10-digit mobile number.", phoneInput);
        return;
      }

      var messageText =
        "Hello Shubham Beauty Salon, I would like to inquire about a slot.\n" +
        "Name: " + customerName + "\n" +
        "Mobile: " + cleanedPhone + "\n" +
        "Service: " + selectedService + "\n" +
        "Preferred Day: " + selectedDay + "\n" +
        "Preferred Time: " + selectedTime;

      var whatsappUrl = "https://wa.me/919414701270?text=" + encodeURIComponent(messageText);

      renderConfirmation(
        {
          name: customerName,
          phone: cleanedPhone,
          service: selectedService,
          day: selectedDay,
          time: selectedTime
        },
        whatsappUrl
      );

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
});
