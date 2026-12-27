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
var contacts = [];
var currentId = null;

// ===== Add =====
saveContactBtn.addEventListener("click", function () {
  var contact = {
    id: Date.now(),
    name: fullName.value,
    phone: phoneNumber.value,
    email: emailAddress.value,
    address: address.value,
  };

  contacts.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contacts));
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

// ===== Display =====
function displayContacts() {
  var cards = "";

  for (let i = 0; i < contacts.length; i++) {
    cards += `
      <div class="col-md-6">
        <div class="contact-card">
          <div class="contact-header">
            <div class="contact-avatar bg-danger">
              ${contacts[i].name.charAt(0)}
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
          <div class="contact-actions">
            <button class="contact-action call" title="Call">
              <i class="fas fa-phone"></i>
            </button>
            <button class="contact-action email" title="Email">
              <i class="fas fa-envelope"></i>
            </button>
            <button class="contact-action favorite" title="Favorite">
              <i class="far fa-star"></i>
            </button>
            <button class="contact-action emergency" title="Emergency">
              <i class="far fa-heart"></i>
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

  rowData.innerHTML = cards;
  totalContacts.innerHTML = contacts.length;
  contactsCount.innerHTML = contacts.length;
}
// ===== Edit =====
function editContact(id) {
  var contact = contacts.find(function (contact) {
    return contact.id === id;
  });

  currentId = id;

  fullName.value = contact.name;
  phoneNumber.value = contact.phone;
  emailAddress.value = contact.email;
  address.value = contact.address;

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
  var contact = contacts.find(function (contact) {
    return contact.id === currentId;
  });

  contact.name = fullName.value;
  contact.phone = phoneNumber.value;
  contact.email = emailAddress.value;
  contact.address = address.value;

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

// ===== Load saved contacts =====
if (localStorage.getItem("contacts") !== null) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
  displayContacts();
}
