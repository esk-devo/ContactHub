var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var rowData = document.getElementById("rowData");
var contactForm = document.getElementById("contactForm");
var addContactModal = document.getElementById("addContactModal");
var totalContacts = document.getElementById("totalContacts");
var contactsCount = document.getElementById("contactsCount");
var favoritesCount = document.getElementById("favoritesCount");
var emergencyCount = document.getElementById("emergencyCount");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");
var searchInput = document.getElementById("searchInput");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var modalTitle = document.getElementById("addContactModalLabel");
var photoInput = document.getElementById("photoInput");
var photoPreview = document.querySelector(".contact-photo-preview");
var contacts = [];
var currentId = null;
var currentPhoto = "";

// ===== Validation =====
function validateForm() {
  var phoneRegex = /^(\+20|0)1[0125][0-9]{8}$/;
  var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  var nameRegex = /^[a-zA-Z\u0621-\u064A\s]{2,50}$/;

  if (!nameRegex.test(fullName.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name must be 2-50 letters only.",
    });
    return false;
  }

  if (!phoneRegex.test(phoneNumber.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Enter a valid Egyptian number, e.g. 01012345678",
    });
    return false;
  }

  if (emailAddress.value !== "" && !emailRegex.test(emailAddress.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Enter a valid email, e.g. name@example.com",
    });
    return false;
  }

  if (/[<>]/.test(address.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Address",
      text: "Address can't contain < or >",
    });
    return false;
  }

  var isDuplicate = contacts.some(function (contact) {
    return contact.phone === phoneNumber.value && contact.id !== currentId;
  });

  if (isDuplicate) {
    Swal.fire({
      icon: "error",
      title: "Duplicate Phone",
      text: "A contact with this phone number already exists.",
    });
    return false;
  }

  return true;
}

// ===== Photo =====
function showPhoto(photo) {
  currentPhoto = photo;

  if (photo) {
    photoPreview.innerHTML = `<img src="${photo}" alt="Contact photo">`;
  } else {
    photoPreview.innerHTML = `<i class="fas fa-user"></i>`;
  }
}

photoInput.addEventListener("change", function () {
  var file = photoInput.files[0];

  if (!file) {
    return;
  }

  var img = new Image();

  img.onload = function () {
    var size = 200;
    var side = Math.min(img.width, img.height);
    var canvas = document.createElement("canvas");
    var ctx = canvas.getContext("2d");

    canvas.width = size;
    canvas.height = size;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);

    showPhoto(canvas.toDataURL("image/jpeg", 0.8));
    URL.revokeObjectURL(img.src);
  };

  img.onerror = function () {
    Swal.fire({
      icon: "error",
      title: "Invalid Photo",
      text: "Please choose an image file.",
    });
  };

  img.src = URL.createObjectURL(file);
  photoInput.value = "";
});

// ===== Add =====
saveContactBtn.addEventListener("click", function () {
  if (validateForm() === false) {
    return;
  }

  var contact = {
    id: Date.now(),
    name: fullName.value,
    phone: phoneNumber.value,
    email: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    isFavorite: isFavorite.checked,
    isEmergency: isEmergency.checked,
    photo: currentPhoto,
  };

  contacts.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  searchInput.value = "";
  displayContacts();

  contactForm.reset();
  bootstrap.Modal.getOrCreateInstance(addContactModal).hide();

  Swal.fire({
    title: "Added!",
    text: "Contact has been added successfully.",
    icon: "success",
    timer: 1500,
    showConfirmButton: false,
  });
});

// ===== Initials =====
function getInitials(name) {
  var words = name.trim().split(/\s+/);
  var initials = words[0].charAt(0);

  if (words.length > 1) {
    initials += "\u200c" + words[1].charAt(0);
  }

  return initials.toUpperCase();
}

// ===== Avatar =====
function getAvatar(contact) {
  if (contact.photo) {
    return `<img src="${contact.photo}" alt="">`;
  }

  return getInitials(contact.name);
}

// ===== Display =====
function displayContacts() {
  var cards = "";
  var term = searchInput.value.trim().toLowerCase();

  for (let i = 0; i < contacts.length; i++) {
    var isMatch =
      contacts[i].name.toLowerCase().includes(term) ||
      contacts[i].phone.includes(term) ||
      contacts[i].email.toLowerCase().includes(term);

    if (!isMatch) {
      continue;
    }

    cards += `
      <div class="col-md-6">
        <div class="contact-card">
          <div class="contact-header">
            <div class="contact-avatar ${contacts[i].isFavorite ? "favorite" : ""} ${contacts[i].isEmergency ? "emergency" : ""}">
              ${getAvatar(contacts[i])}
            </div>
            <div class="contact-info">
              <h4>${contacts[i].name}</h4>
            </div>
          </div>
          <div class="contact-details">
            <div class="contact-detail phone">
              <i class="fas fa-phone"></i>
              <span>${contacts[i].phone}</span>
            </div>
            <div class="contact-detail email">
              <i class="fas fa-envelope"></i>
              <span>${contacts[i].email}</span>
            </div>
            <div class="contact-detail address">
              <i class="fas fa-map-marker-alt"></i>
              <span>${contacts[i].address}</span>
            </div>
          </div>
          <div class="contact-tags">
            <span class="tag text-capitalize ${contacts[i].group} ${contacts[i].group ? "" : "d-none"}">${contacts[i].group}</span>
            <span class="tag emergency ${contacts[i].isEmergency ? "" : "d-none"}"><i class="fas fa-heartbeat"></i> Emergency</span>
          </div>
          <div class="contact-actions">
            <a href="tel:${contacts[i].phone}" class="contact-action call text-decoration-none" title="Call">
              <i class="fas fa-phone"></i>
            </a>
            <a href="mailto:${contacts[i].email}" class="contact-action email text-decoration-none ${contacts[i].email ? "" : "d-none"}" title="Email">
              <i class="fas fa-envelope"></i>
            </a>
            <button class="contact-action favorite ${contacts[i].isFavorite ? "active" : ""}" title="Favorite" onclick="toggleFavorite(${contacts[i].id})">
              <i class="${contacts[i].isFavorite ? "fas" : "far"} fa-star"></i>
            </button>
            <button class="contact-action emergency ${contacts[i].isEmergency ? "active" : ""}" title="Emergency" onclick="toggleEmergency(${contacts[i].id})">
              <i class="${contacts[i].isEmergency ? "fas" : "far"} fa-heart"></i>
            </button>
            <button class="contact-action" title="Edit" onclick="editContact(${contacts[i].id})">
              <i class="fas fa-edit"></i>
            </button>
            <button class="contact-action delete" title="Delete" onclick="deleteContact(${contacts[i].id})">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>`;
  }

  if (cards === "") {
    cards = `<p class="text-center text-secondary py-5">No contacts found</p>`;
  }

  rowData.innerHTML = cards;
  totalContacts.innerHTML = contacts.length;
  contactsCount.innerHTML = contacts.length;

  var favorites = contacts.filter(function (contact) {
    return contact.isFavorite;
  });
  var emergencies = contacts.filter(function (contact) {
    return contact.isEmergency;
  });

  favoritesCount.innerHTML = favorites.length;
  emergencyCount.innerHTML = emergencies.length;
  displaySideList(favorites, favoritesList, "favorites-call");
  displaySideList(emergencies, emergencyList, "emergency-call");
}

// ===== Favorites & Emergency =====
function toggleFavorite(id) {
  var contact = contacts.find(function (contact) {
    return contact.id === id;
  });

  contact.isFavorite = !contact.isFavorite;

  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();
}

function toggleEmergency(id) {
  var contact = contacts.find(function (contact) {
    return contact.id === id;
  });

  contact.isEmergency = !contact.isEmergency;

  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();
}

function displaySideList(list, element, btnClass) {
  var cards = "";

  for (let i = 0; i < list.length; i++) {
    cards += `
      <div class="sidebar-contact-card">
        <div class="sidebar-contact-avatar" style="background: #7c3aed">
          ${getAvatar(list[i])}
        </div>
        <div class="sidebar-contact-info">
          <h5>${list[i].name}</h5>
          <p>${list[i].phone}</p>
        </div>
        <a href="tel:${list[i].phone}" class="sidebar-call-btn text-decoration-none ${btnClass}" aria-label="Call">
          <i class="fas fa-phone"></i>
        </a>
      </div>`;
  }

  element.innerHTML = cards;
}

// ===== Edit =====
function editContact(id) {
  var contact = contacts.find(function (contact) {
    return contact.id === id;
  });

  currentId = id;
  modalTitle.innerHTML = "Edit Contact";

  fullName.value = contact.name;
  phoneNumber.value = contact.phone;
  emailAddress.value = contact.email;
  address.value = contact.address;
  group.value = contact.group || "";
  notes.value = contact.notes || "";
  isFavorite.checked = contact.isFavorite;
  isEmergency.checked = contact.isEmergency;
  showPhoto(contact.photo || "");

  saveContactBtn.classList.add("d-none");
  updateContactBtn.classList.remove("d-none");

  bootstrap.Modal.getOrCreateInstance(addContactModal).show();
}

// ===== Delete =====
function deleteContact(id) {
  Swal.fire({
    title: "Delete Contact?",
    text: "This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
  }).then(function (result) {
    if (result.isConfirmed) {
      contacts = contacts.filter(function (contact) {
        return contact.id !== id;
      });

      localStorage.setItem("contacts", JSON.stringify(contacts));
      displayContacts();

      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}

// ===== Update =====
updateContactBtn.addEventListener("click", function () {
  if (validateForm() === false) {
    return;
  }

  var contact = contacts.find(function (contact) {
    return contact.id === currentId;
  });

  contact.name = fullName.value;
  contact.phone = phoneNumber.value;
  contact.email = emailAddress.value;
  contact.address = address.value;
  contact.group = group.value;
  contact.notes = notes.value;
  contact.isFavorite = isFavorite.checked;
  contact.isEmergency = isEmergency.checked;
  contact.photo = currentPhoto;

  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();

  bootstrap.Modal.getOrCreateInstance(addContactModal).hide();

  Swal.fire({
    title: "Updated!",
    text: "Contact has been updated successfully.",
    icon: "success",
    timer: 1500,
    showConfirmButton: false,
  });
});

// ===== Open add form =====
document.getElementById("addContactBtn").addEventListener("click", function () {
  currentId = null;
  modalTitle.innerHTML = "Add New Contact";
  contactForm.reset();
  showPhoto("");
  saveContactBtn.classList.remove("d-none");
  updateContactBtn.classList.add("d-none");
});

// ===== Search =====
searchInput.addEventListener("input", function () {
  displayContacts();
});

// ===== Load saved contacts =====
if (localStorage.getItem("contacts") !== null) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
}

displayContacts();