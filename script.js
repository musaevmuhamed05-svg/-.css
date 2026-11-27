
// ФИЛЬТР ПРОЕКТОВ
function filterProjects(category, button) {
    const projects = document.querySelectorAll(".project-item");
    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    projects.forEach(project => {
        if (category === "all" || project.dataset.category === category) {
            project.style.display = "block";
        } else {
            project.style.display = "none";
        }
    });
}

// МОДАЛЬНОЕ ОКНО ПРОЕКТОВ
function showProject(title, description) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDescription").textContent = description;

    const modal = new bootstrap.Modal(document.getElementById("projectModal"));
    modal.show();
}

// ВЫБОР УСЛУГИ
function chooseService(service) {
    document.getElementById("contactService").value = service;

    document.getElementById("contacts").scrollIntoView({
        behavior: "smooth"
    });
}

// ОБРАБОТКА ФОРМЫ
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("contactService").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !service || !message) {
        alert("Заполните все поля!");
        return;
    }

    const request = {
        name: name,
        email: email,
        service: service,
        message: message,
        date: new Date().toLocaleString()
    };

    let requests = JSON.parse(localStorage.getItem("techworldRequests")) || [];

    requests.push(request);

    localStorage.setItem("techworldRequests", JSON.stringify(requests));

    document.getElementById("formMessage").innerHTML =
        '<div class="alert alert-success">✅ Ваша заявка успешно сохранена!</div>';

    contactForm.reset();
});

// ЗАКРЫТИЕ МОБИЛЬНОГО МЕНЮ ПОСЛЕ ПЕРЕХОДА
document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    link.addEventListener("click", function() {
        const menu = document.getElementById("menu");

        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});
