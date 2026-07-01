

const doctors = [
    {
        name: "Михаил Плотников",
        speciality: "Главный хирург",
        image: "static/images/smiling-doctor-dental-office.jpg",
        description: "Более 15 лет проводит сложные хирургические операции и имплантацию любой сложности."
    },
    {
        name: "Анатолий Распутин",
        speciality: "Гнатолог",
        image: "static/images/preparing-utensils-microneedling-procedure.jpg",
        description: "Специализируется на лечении ВНЧС и восстановлении правильного прикуса."
    },
    {
        name: "Армен Гайдулянов",
        speciality: "Стоматолог-хирург",
        image: "static/images/dentist-standing-with-his-arms-crossed.jpg",
        description: "Проводит удаление зубов любой сложности и костную пластику."
    },
    {
        name: "Елена Кирина",
        speciality: "Детский стоматолог",
        image: "static/images/smiling-happily-with-hand-hip-confident.jpg",
        description: "Работает с детьми и помогает преодолеть страх перед лечением."
    }
];

let current = 0;

const image = document.getElementById("doctorImage");
const nameElement = document.getElementById("doctorName");
const speciality = document.getElementById("doctorSpeciality");
const description = document.getElementById("doctorDescription");
const counter = document.getElementById("currentNumber");

const selectorItems = document.querySelectorAll(
    ".doctor-selector__item"
);

function renderDoctor() {

    const doctor = doctors[current];

    image.classList.remove("fade");
    nameElement.classList.remove("fade");

    void image.offsetWidth;

    image.src = doctor.image;
    nameElement.textContent = doctor.name;
    speciality.textContent = doctor.speciality;
    description.textContent = doctor.description;

    counter.textContent =
        String(current + 1).padStart(2, "0");

    image.classList.add("fade");
    nameElement.classList.add("fade");

    selectorItems.forEach(item =>
        item.classList.remove("active")
    );

    selectorItems[current].classList.add("active");
}

document.getElementById("nextDoctor")
.addEventListener("click", () => {
    current++;

    if(current >= doctors.length){
        current = 0;
    }

    renderDoctor();
});

document.getElementById("prevDoctor")
.addEventListener("click", () => {
    current--;

    if(current < 0){
        current = doctors.length - 1;
    }

    renderDoctor();
});

selectorItems.forEach(item => {
    item.addEventListener("click", () => {
        current = Number(item.dataset.index);
        renderDoctor();
    });
});

renderDoctor();