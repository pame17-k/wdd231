const container = document.querySelector("#pet-container");

const lastPet = localStorage.getItem("lastViewedPet");
if (lastPet) {
    document.querySelector("#last-pet").textContent = `Last viewed pet: ${lastPet}`;
}

async function loadPets() {
    try {
        const response = await fetch("data/pets.json");
        if (!response.ok) {
            throw new Error ("Failed to load pet data");
        }

        const pets = await response.json();
        displayPets(pets);
    } catch (error) {
        console.error(error);
        document.querySelector("#pet-container").innerHTML = "<p>Unable to load pets at this time.</p>";
    }
}


function displayPets(pets) {
    pets.forEach((pet) => {
        const card = document.createElement("article");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${pet.image}" alt="${pet.name}" loading="lazy">
            <h3>${pet.name}</h3>
            <p><strong>Type:</strong> ${pet.type}</p>
            <p><strong>Age:</strong> ${pet.age}</p>
            <p>${pet.description}</p>
        `;

        card.addEventListener ("click", () => {
            const modal = document.querySelector("#petModal");
            const modalContent = document.querySelector("#modalContent");

            localStorage.setItem("lastViewedPet", pet.name);
            

            modalContent.innerHTML = `
                <img src="${pet.image}" alt="${pet.name}" loading="lazy">
                <h3>${pet.name}</h3>
                <p><strong>Type:</strong> ${pet.type}</p>
                <p><strong>Age:</strong> ${pet.age}</p>
                <p>${pet.description}</p>
            `;

            modal.showModal();
        });
        container.appendChild(card);

    });
}

document.querySelector("#closeModal").addEventListener("click", () => {
    document.querySelector("#petModal").close();
});

loadPets();

