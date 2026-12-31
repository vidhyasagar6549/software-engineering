import { validateForm } from "./validate.js";
import { setupTheme } from "./theme.js";

class ResourceStore {

    constructor() {
        this.resources = this.loadResources();
    }

    loadResources() {

        try {

            let data = localStorage.getItem("resourceShelfData");

            if (data === null) {
                return [];
            }

            let parsedData = JSON.parse(data);

            if (Array.isArray(parsedData)) {
                return parsedData;
            }

            return [];

        } catch (error) {

            formError.textContent =
                "Saved data was damaged; starting fresh";

            return [];

        }

    }

    saveResources() {

        localStorage.setItem(
            "resourceShelfData",
            JSON.stringify(this.resources)
        );

    }

    add(resource) {

        this.resources.push(resource);

        this.saveResources();

    }

    remove(id) {

        this.resources = this.resources.filter(
            resource => resource.id !== id
        );

        this.saveResources();

    }

    update(id, updatedResource) {

        this.resources = this.resources.map(resource =>
            resource.id === id ? updatedResource : resource
        );

        this.saveResources();

    }

    getAll() {
        return this.resources;
    }

}

let resourceForm = document.getElementById("resourceForm");

let titleInput = document.getElementById("title");

let urlInput = document.getElementById("url");

let subjectInput = document.getElementById("subject");

let shelf = document.getElementById("shelf");

let formError = document.getElementById("formError");

let submitBtn = document.getElementById("submitBtn");

let cancelBtn = document.getElementById("cancelBtn");

let editingId = null;

const store = new ResourceStore();

function readForm() {

    return {
        id: editingId !== null ? editingId : Date.now(),
        title: titleInput.value.trim(),
        url: urlInput.value.trim(),
        subject: subjectInput.value
    };

}

function renderResources() {

    let resources = store.getAll();

    shelf.innerHTML = resources.map(resource => {

        return `
            <div class="resource-card">

                <h3></h3>

                <span class="badge"></span>

                <br>

                <a target="_blank" rel="noopener noreferrer">
                    Open Resource
                </a>

                <br>

                <button class="edit-btn" data-id="${resource.id}">
                    Edit
                </button>

                <button class="delete-btn" data-id="${resource.id}">
                    Delete
                </button>

            </div>
        `;

    }).join("");

    let cards = shelf.querySelectorAll(".resource-card");

    cards.forEach((card, index) => {

        card.querySelector("h3").textContent =
            resources[index].title;

        card.querySelector(".badge").textContent =
            resources[index].subject;

        let link = card.querySelector("a");

        try {

            let url = new URL(resources[index].url);

            if (url.protocol === "http:" || url.protocol === "https:") {
                link.href = url.href;
            } else {
                link.removeAttribute("href");
            }

        } catch (error) {

            link.removeAttribute("href");

        }

    });

}

function resetForm() {

    resourceForm.reset();

    editingId = null;

    submitBtn.textContent = "Add";

    cancelBtn.hidden = true;

    formError.textContent = "";

}

function editResource(id) {

    let resource = store.getAll().find(
        item => item.id === id
    );

    if (!resource) {
        return;
    }

    editingId = resource.id;

    titleInput.value = resource.title;

    urlInput.value = resource.url;

    subjectInput.value = resource.subject;

    submitBtn.textContent = "Update";

    cancelBtn.hidden = false;

    formError.textContent = "";

    titleInput.focus();

}

function deleteResource(id) {

    store.remove(id);

    if (editingId === id) {
        resetForm();
    }

    renderResources();

}

resourceForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let resource = readForm();

    let error = validateForm({
        ...resource,
        resources: store.getAll()
    });

    if (error !== "") {

        formError.textContent = error;

        return;

    }

    formError.textContent = "";

    if (editingId !== null) {

        store.update(editingId, resource);

    } else {

        store.add(resource);

    }

    renderResources();

    resetForm();

});

shelf.addEventListener("click", function(event) {

    if (event.target.classList.contains("edit-btn")) {

        let id = Number(event.target.dataset.id);

        editResource(id);

    }

    if (event.target.classList.contains("delete-btn")) {

        let id = Number(event.target.dataset.id);

        deleteResource(id);

    }

});

cancelBtn.addEventListener("click", function() {

    resetForm();

});

setupTheme();

renderResources();