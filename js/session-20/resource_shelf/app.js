let resourceForm = document.getElementById("resourceForm");

let titleInput = document.getElementById("title");

let urlInput = document.getElementById("url");

let subjectInput = document.getElementById("subject");

let shelf = document.getElementById("shelf");

let formError = document.getElementById("formError");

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

    getAll() {
        return this.resources;
    }

}

const store = new ResourceStore();

function readForm() {

    console.log("readForm");

    let resource = {
        id: Date.now(),
        title: titleInput.value.trim(),
        url: urlInput.value.trim(),
        subject: subjectInput.value
    };

    return resource;

}

function saveResources(resource) {

    console.log("saveResources");

    store.add(resource);

}

function renderResources() {

    console.log("renderResources");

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

        card.querySelector("a").href =
            resources[index].url;

    });

}

function deleteResource(id) {

    console.log("deleteResource");

    store.remove(id);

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

    saveResources(resource);

    renderResources();

    resourceForm.reset();

});

shelf.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        let id = Number(event.target.dataset.id);

        deleteResource(id);

    }

});

renderResources();