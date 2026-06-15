// Système de gestion de base de données des employés (frontend uniquement)
// Remarque : l'ajout/suppression d'employés met à jour les données uniquement en mémoire.
// Les changements ne sont PAS enregistrés de façon permanente dans data.json ou dans un backend.

(async function () {
    // Récupère les données initiales des employés depuis data.json (fichier statique)
    const data = await fetch("data.json");
    const res = await data.json();
    let employees = res;

    // Suit l'employé sélectionné
    let selectedEmployeeId = employees[0].id;
    let selectedEmployee = employees[0];

    // Éléments du DOM pour la liste des employés et les détails de l'employé
    const employeeList = document.querySelector(".employees__names--list");
    const employeeInfo = document.querySelector(".employees__single--info");

    // ---------------- Logique d'ajout d'employé ----------------
    const createEmployee = document.querySelector(".createEmployee");
    const addEmployeeModal = document.querySelector(".addEmployee");
    const addEmployeeForm = document.querySelector(".addEmployee_create");

    // Affiche la fenêtre modale d'ajout d'employé
    createEmployee.addEventListener("click", () => {
        addEmployeeModal.style.display = "flex";
    });

    // Ferme la fenêtre modale lorsqu'on clique en dehors du formulaire
    addEmployeeModal.addEventListener("click", (e) => {
        if (e.target.className === "addEmployee") {
            addEmployeeModal.style.display = "none";
        }
    });

    // Limite la date de naissance pour imposer un âge minimum de 18 ans
    const dobInput = document.querySelector(".addEmployee_create--dob");
    dobInput.max = `${new Date().getFullYear() - 18}-${new Date().toISOString().slice(5, 10)}`;

    // Gère l'envoi du formulaire d'ajout d'employé
    addEmployeeForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Récupère les données du formulaire
        const formData = new FormData(addEmployeeForm);
        const values = [...formData.entries()];
        let empData = {};
        values.forEach((val) => {
            empData[val[0]] = val[1];
        });

        // Génère les données du nouvel employé
        empData.id = employees[employees.length - 1].id + 1;
        empData.age = new Date().getFullYear() - parseInt(empData.dob.slice(0, 4), 10);
        empData.imageUrl = empData.imageUrl || "gfg.png";

        // Ajoute à la liste locale des employés (non enregistré dans le fichier)
        employees.push(empData);

        // Recrée l'affichage de la liste des employés
        renderEmployees();

        // Réinitialise le formulaire et ferme la fenêtre modale
        addEmployeeForm.reset();
        addEmployeeModal.style.display = "none";
    });
    // ----------------------------------------------------

    // ---------------- Logique de sélection et suppression d'employé ----------------
    employeeList.addEventListener("click", (e) => {
        // Sélectionne un employé
        if (e.target.tagName === "SPAN" && selectedEmployeeId !== e.target.id) {
            selectedEmployeeId = e.target.id;
            renderEmployees();
            renderSingleEmployee();
        }

        // Supprime un employé
        if (e.target.tagName === "I") {
            employees = employees.filter((emp) => String(emp.id) !== e.target.parentNode.id);

            // Si l'employé supprimé était sélectionné, met à jour la sélection
            if (String(selectedEmployeeId) === e.target.parentNode.id) {
                selectedEmployeeId = employees[0]?.id || -1;
                selectedEmployee = employees[0] || {};
                renderSingleEmployee();
            }

            renderEmployees();
        }
    });
    // ----------------------------------------------------------------

    // ---------------- Affichage de tous les employés ----------------
    const renderEmployees = () => {
        employeeList.innerHTML = "";
        employees.forEach((emp) => {
            const employee = document.createElement("span");
            employee.classList.add("employees__names--item");

            // Met en évidence l'employé sélectionné
            if (parseInt(selectedEmployeeId, 10) === emp.id) {
                employee.classList.add("selected");
                selectedEmployee = emp;
            }

            // Affiche le nom de l'employé avec le bouton de suppression
            employee.setAttribute("id", emp.id);
            employee.innerHTML = `${emp.firstName} ${emp.lastName} 
                <i class="employeeDelete">&#10060;</i>`;
            employeeList.append(employee);
        });
    };
    // ------------------------------------------------------

    // ---------------- Affichage d'un employé ----------------
    const renderSingleEmployee = () => {
        // Aucun employé n'est sélectionné
        if (selectedEmployeeId === -1) {
            employeeInfo.innerHTML = "";
            return;
        }

        // Affiche les détails de l'employé sélectionné
        employeeInfo.innerHTML = `
        <img src="${selectedEmployee.imageUrl}" />
        <span class="employees__single--heading">
        ${selectedEmployee.firstName} ${selectedEmployee.lastName} 
            (${selectedEmployee.age})
        </span>
        <span>${selectedEmployee.address}</span>
        <span>${selectedEmployee.email}</span>
        <span>Mobile - ${selectedEmployee.contactNumber}</span>
        <span>DOB - ${selectedEmployee.dob}</span>
      `;
    };
    // --------------------------------------------------------

    // Rendu initial
    renderEmployees();
    if (selectedEmployee) renderSingleEmployee();
})();