var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var saveContactBtn = document.getElementById("saveContactBtn");
var rowData = document.getElementById("rowData");

var contacts = [];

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
});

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
            <button class="contact-action" title="Edit">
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
}

function deleteContact(id) {
  contacts = contacts.filter(function (contact) {
    return contact.id !== id;
  });

  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();
}

if (localStorage.getItem("contacts") !== null) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
  displayContacts();
}