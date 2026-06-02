document.getElementById("portfolioForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    document.querySelectorAll(".error").forEach(err => err.textContent = "");

    const projectName = document.getElementById("projectName").value.trim();
    if (projectName.length < 3) {
        document.getElementById("nameError").textContent =
            "Project name must have at least 3 characters.";
        isValid = false;
    }

    const description = document.getElementById("description").value.trim();
    if (description.length < 10) {
        document.getElementById("descError").textContent =
            "Description must have at least 10 characters.";
        isValid = false;
    }

    const url = document.getElementById("url").value.trim();
    const urlPattern = /^https?:\/\/[^\s]+\.[^\s]+$/;

    if (!urlPattern.test(url)) {
        document.getElementById("urlError").textContent =
            "Please enter a valid URL.";
        isValid = false;
    }

    const category = document.getElementById("category").value;
    if (category === "") {
        document.getElementById("catError").textContent =
            "Please select a study area.";
        isValid = false;
    }

    const technologies = document.getElementById("technologies").value.trim();
    if (technologies.length < 2) {
        document.getElementById("techError").textContent =
            "Please specify technologies used.";
        isValid = false;
    }

    const date = document.getElementById("date").value;
    if (!date) {
        document.getElementById("dateError").textContent =
            "Please select a completion date.";
        isValid = false;
    }

    const file = document.getElementById("image").files[0];

    if (!file) {
        document.getElementById("imgError").textContent =
            "Please upload an image.";
        isValid = false;
    } else if (!file.type.startsWith("image/")) {
        document.getElementById("imgError").textContent =
            "Only image files are allowed.";
        isValid = false;
    } else if (file.size > 2 * 1024 * 1024) {
        document.getElementById("imgError").textContent =
            "Image must be under 2MB.";
        isValid = false;
    }

    if (!isValid) return;

    const table = document.getElementById("projectsTable").querySelector("tbody");
    const row = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = projectName;

    const tdDesc = document.createElement("td");
    tdDesc.textContent = description;

    const tdUrl = document.createElement("td");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = "View";
    link.target = "_blank";
    tdUrl.appendChild(link);

    const tdCategory = document.createElement("td");
    tdCategory.textContent = category;

    const tdTech = document.createElement("td");
    tdTech.textContent = technologies;

    const tdImage = document.createElement("td");

    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    img.width = 60;
    img.alt = projectName;
    img.loading = "lazy";

    img.onload = () => {
        URL.revokeObjectURL(img.src);
    };

    tdImage.appendChild(img);

    const tdDate = document.createElement("td");
    tdDate.textContent = date;

    row.appendChild(tdName);
    row.appendChild(tdDesc);
    row.appendChild(tdUrl);
    row.appendChild(tdCategory);
    row.appendChild(tdTech);
    row.appendChild(tdImage);
    row.appendChild(tdDate);

    table.appendChild(row);

    document.getElementById("portfolioForm").reset();
});