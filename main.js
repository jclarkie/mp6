let items = [];
let nextCtr = 10001;
let editCtr = null;

let submitBtn = document.getElementById("submitBtn");
let cancelBtn = document.getElementById("cancelBtn");
let messageDiv = document.getElementById("message");
let recordsBody = document.getElementById("recordsBody");
let grandTotalEl = document.getElementById("grandTotal");

function handleSubmit() {
	let itemName = form.itemName.value;
	let quantityStr = form.quantity.value;
	let priceStr = form.price.value;

	if (itemName === "") {
		messageDiv.innerText = "Please enter the item name.";
		return;
	}

	if (quantityStr === "") {
		messageDiv.innerText = "Please enter the quantity.";
		return;
	}

	if (priceStr === "") {
		messageDiv.innerText = "Please enter the price.";
		return;
	}
	
	let quantity = parseInt(quantityStr);
	let price = parseInt(priceStr);

	if (quantity !== quantity || price !== price) {
		messageDiv.innerText = "Please enter valid numbers for quantity and price.";
		return;
	}

	if (quantity <= 0 || price < 0) {
		messageDiv.innerText = "Quantity must be greater than 0 and price cannot be negative.";
		return;
	}

	let totalPrice = quantity * price;

	if (editCtr === null) {
		let currentCtr = nextCtr;
		nextCtr = nextCtr + 1;

		let newItem = {
			ctr: currentCtr,
			itemName: itemName,
			quantity: quantity,
			price: price,
			totalPrice: totalPrice
		};
		
		items[items.length] = newItem;
		messageDiv.innerHTML = "Record " + currentCtr + " was added successfully.";
	} else {
		for (let i = 0; i < items.length; i++) {
			if (items[i].ctr === editCtr) {
				items[i].itemName = itemName;
				items[i].quantity = quantity;
				items[i].price = price;
				items[i].totalPrice = totalPrice;
				messageDiv.innerHTML = "Record " + editCtr + " was updated successfully.";
				break;
			}
		}
		resetForm();
	}

	clearInputs();
	renderTable();
}

function editItem(ctr) {
	for (let i = 0; i < items.length; i++) {
		if (items[i].ctr === ctr) {
			editCtr = ctr;
			form.itemName.value = items[i].itemName;
			form.quantity.value = items[i].quantity;
			form.price.value = items[i].price;

			submitBtn.innerText = "Save Update";
			cancelBtn.style.display = "inline-block";
			messageDiv.innerText = "You are updating record " + ctr + ".";
			return;
		}
	}
}

function cancelEdit() {
	resetForm();
	clearInputs();
	messageDiv.innerText = "";
}

function resetForm() {
	editCtr = null;
	submitBtn.innerText = "Add Item";
	cancelBtn.style.display = "none";
}

function clearInputs() {
	form.itemName.value = "";
	form.quantity.value = "";
	form.price.value = "";
}

function deleteItem(ctr) {
	let newItems = [];
	let found = false;

	for (let i = 0; i < items.length; i++) {
		if (items[i].ctr === ctr) {
			found = true;
		} else {
			newItems[newItems.length] = items[i];
		}
	}

	if (found) {
		items = newItems;
		messageDiv.innerText = "Record " + ctr + " was deleted successfully.";

		if (editCtr === ctr) {
			cancelEdit();
		}

		renderTable();
	}
}

function renderTable() {
	let tableHTML = "";
	let grandTotal = 0;

	for (let i = 0; i < items.length; i++) {
		let item = items[i];
		grandTotal = grandTotal + item.totalPrice;

		tableHTML += "<tr>";
		tableHTML += "<td>" + item.ctr + "</td>";
		tableHTML += "<td>" + item.itemName + "</td>";
		tableHTML += "<td>" + item.quantity + "</td>";
		tableHTML += "<td>" + item.price + "</td>";
		tableHTML += "<td>" + item.totalPrice + "</td>";
		tableHTML += "<td class='action-btns text-center'>";
		tableHTML += "<button type='button' onclick='editItem(" + item.ctr + ")'>Update</button> ";
		tableHTML += "<button type='button' onclick='deleteItem(" + item.ctr + ")'>Delete</button>";
		tableHTML += "</td>";
		tableHTML += "</tr>";
	}

	recordsBody.innerHTML = tableHTML;
	grandTotalEl.innerText = grandTotal;
}

renderTable();
