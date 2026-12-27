# ContactHub 📇

A contact manager built with **HTML, CSS, Bootstrap 5 and vanilla JavaScript**. No frameworks, no backend.

I wrote this README for people who are still learning: it explains how the project works, step by step, and why each part is written the way it is.

**[🔗 Live Demo](https://esk-devo.github.io/ContactHub/)**

![ContactHub screenshot](images/screenshot.png)

## Who is this for?

- You are learning JavaScript and already know arrays, objects and functions.
- You want to build your first full CRUD project and understand every line of it.

**Tip:** don't copy the code. Read the idea behind a step, try to write it yourself, then compare it with `js/main.js`.

## Features

- Add, edit and delete contacts
- Search by name, phone or email
- Favorites and Emergency lists
- Call or email a contact in one click
- Form validation, including duplicate phone numbers
- A photo for each contact
- Data stays after a page refresh

## Run it locally

```bash
git clone https://github.com/esk-devo/ContactHub.git
```

Open the folder in VS Code, right-click `index.html` and choose **Open with Live Server** (a VS Code extension). You need an internet connection, because the icons, fonts and SweetAlert2 load from a CDN.

## Files

| File | What is inside |
|---|---|
| `index.html` | The page layout and the form |
| `css/style.css` | Colors and styling |
| `js/main.js` | All the logic, split into sections with a title above each one |

---

# How it was built

## The main idea

Everything in this project follows the same cycle:

**Change the array → save it to LocalStorage → draw the cards again**

Once this line makes sense, the whole project makes sense.

## 1. Add a contact (Create)

Read the form, put the values in an object, and push it to the array:

```js
var contact = {
  id: Date.now(),
  name: fullName.value,
  phone: phoneNumber.value,
};

contacts.push(contact);
```

**Why `Date.now()`?** It gives each contact a different number. We use it later to know which contact to edit or delete.

## 2. Show the contacts (Read)

Loop over the array, build the HTML for each contact, then put it on the page once:

```js
function displayContacts() {
  var cards = "";

  for (let i = 0; i < contacts.length; i++) {
    cards += `<h4>${contacts[i].name}</h4>`;
  }

  rowData.innerHTML = cards;
}
```

## 3. Save the data (LocalStorage)

The array is lost on every refresh, so we store it in the browser. LocalStorage only stores text, so we convert the array to text when saving and back to an array when loading:

```js
// Save
localStorage.setItem("contacts", JSON.stringify(contacts));

// Load
if (localStorage.getItem("contacts") !== null) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
}

displayContacts();
```

**Why the `if`?** On the first visit nothing is stored yet, so `getItem` returns `null`.

## 4. Delete a contact

`filter` returns a new array with everyone except the contact we want to remove:

```js
contacts = contacts.filter(function (contact) {
  return contact.id !== id;
});
```

**Why `id` and not `index`?** While searching, a card's position on the screen is not its position in the array, so you could delete the wrong person. The `id` never changes.

## 5. Edit a contact (Update)

This takes two steps:

1. **Edit button:** get the contact with `find`, fill the form with its data, and keep its `id` in `currentId`.
2. **Update button:** find the contact again using `currentId` and write the new values.

```js
var contact = contacts.find(function (contact) {
  return contact.id === currentId;
});

contact.name = fullName.value;
```

**`find` vs `filter`:** `find` returns the first match. `filter` returns an array of all matches.

## 6. Search

Every time the user types a letter we call `displayContacts`, and inside the loop we skip whoever doesn't match:

```js
if (!contacts[i].name.toLowerCase().includes(term)) {
  continue;
}
```

The real code checks the phone and email too.

## 7. Validation

One function returns `true` or `false`. We call it first when adding and updating, and stop before saving if something is wrong:

```js
if (validateForm() === false) {
  return;
}
```

The patterns for an Egyptian phone number and an Arabic or English name:

```js
var phoneRegex = /^(\+20|0)1[0125][0-9]{8}$/;
var nameRegex = /^[a-zA-Z\u0621-\u064A\s]{2,50}$/;
```

## 8. Favorites

Each contact has an `isFavorite` value, and every click on the star flips it:

```js
contact.isFavorite = !contact.isFavorite;
```

Emergency works exactly the same way.

## 9. Photos

Phone photos are large and LocalStorage only holds about 5 MB. So we shrink each photo to 200×200 with a `canvas` and store it as text with the contact.

---

# Common mistakes

| Mistake | What happens | Fix |
|---|---|---|
| You wrote a function but never called it | Nothing happens, and there is no error | Call it by name, with `()` after it |
| Your code is outside the event listener | It runs once when the page loads, not on click | Move it before the listener's closing `});` |
| You forgot a closing `}` | The whole file stops working | Check the Console (F12) |
| You reset the form before reading it | An empty contact is saved | Read the values first, then reset |
| You only test with data already saved | You miss bugs that appear on the first visit | Test in a private window |
| You show user input with `innerHTML` unchecked | Someone can type HTML and the browser will run it | Reject `<` and `>`, as in `validateForm` |

# Try it yourself

Finished and understood it? Add something new:

1. **Easy:** a button that removes a contact's photo.
2. **Easy:** sort the cards alphabetically.
3. **Medium:** filter by group, for example Friends only.
4. **Medium:** `01012345678` and `+201012345678` are the same number, but the project treats them as different. Fix it.
5. **Hard:** export all contacts to a JSON file, and import them back.

---

## Credits

The base design and the task idea come from **Route Academy**.

## Contact

**Mohammed El-Sakka**: [Portfolio](https://eskdev.vercel.app/) · [LinkedIn](https://linkedin.com/in/mohammed-elsaka) · [GitHub](https://github.com/esk-devo)

If this project helped you, give it a ⭐. Found a mistake? Open an issue.