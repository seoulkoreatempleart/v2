const year = document.querySelector("#currentYear");
const thisYear = new Date();
// thisYear.getFullYear();
year.innerHTML = `©${thisYear.getFullYear()} | S. Irene Yoon`

document.getElementById("lastModified").innerHTML = `Last Modified: ${document.lastModified}`;

const hamburgerButton = document.querySelector("#hamburger");
const navigation = document.querySelector("nav");

hamburgerButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    hamburgerButton.classList.toggle("open");
});


const templePhotos = [
    {
        month: "May",
        season: "Spring",
        location: "West Sidewalk",
        quote: "I do not know and cannot explain precisely how and when promised blessings are received. But I do know promised blessings will be received.  David A. Bednar",
        imgLocation: "images/may-west-sidewalk.webp",
        altText: "West view in May of the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },
    {
        month: "March",
        season: "Spring",
        location: "Main Entrance",
        quote: "We can always have hope. Always! The Lord’s promise to us is certain: “He that endureth in faith and doeth my will, the same shall overcome.”  President Russell M. Nelson",
        imgLocation: "images/march-entrance.webp",
        altText: "View of the main entrance in March, Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },

    {
        month: "June",
        season: "Summer",
        location: "West Sidewalk",
        quote: "It is His Church with the restored fulness of His doctrine and authority in these latter days.  President Dallin H. Oaks",
        imgLocation: "images/june-west-sidewalk.webp",
        altText: "View of the approach from the west sidewalk in June, Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },
    {
        month: "August",
        season: "Summer",
        location: "West Side",
        quote: "Ordinances of the temple will fill our lives with power and strength available in no other way.  President Nelson",
        imgLocation: "images/august-west-side.webp",
        altText: "View from the west side in August, Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },
    {
        month: "April",
        season: "Spring",
        location: "East",
        quote: "Hold on to the first article of faith even if something else is uncertain. And while you wait, wait upon the Lord, which includes trusting in His timing as well as in His promises.  President Dallin H. Oaks",
        imgLocation: "images/april-east.webp",
        altText: "View from the east in April, Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },
    {
        month: "December",
        season: "Winter",
        location: "View From the Driveway",
        quote: "The Savior is in our midst, sometimes personally, frequently through His servants, and always by His Spirit.  President Dallin H. Oaks",
        imgLocation: "images/december-driveway.webp",
        altText: "View from the driveway in Decemeber, Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },
    {
        month: "February",
        season: "Winter",
        location: "Aerial View from the South",
        quote: "Work to draw closer to Jesus Christ by increasing [your] humility. President Spencer W. Kimball defined humility as “teachableness.” He explained: “Teachableness [is] an ability to realize that all virtues and abilities are not concentrated in one’s self.  President Dallin H. Oaks",
        imgLocation: "images/february-aerial.webp",
        altText: "An aerial view in February, Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },
    {
        month: "October",
        season: "Autumn",
        location: "North Side",
        quote: "Strong faith requires more than strong desire. It means daily trying, one step at a time, with prayer and scriptural learning.  President Dallin H. Oaks",
        imgLocation: "images/october-north.webp",
        altText: "North side of the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },
    {
        month: "March",
        season: "Spring",
        location: "West Side",
        quote: "I testify of angels, both the heavenly and the mortal kind. In doing so I am testifying that God never leaves us alone, never leaves us unaided in the challenges that we face.  President Jeffrey R. Holland",
        imgLocation: "images/march-west-side.webp",
        altText: "West view of the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    }
];

createCard(templePhotos);

const springLink = document.querySelector("#spring");
springLink.addEventListener("click", () => {
    createCard(templePhotos.filter(photo => photo.season.includes("Spring")));
});

const summerLink = document.querySelector("#summer");
summerLink.addEventListener("click", () => {
    createCard(templePhotos.filter(photo => photo.season.includes("Summer")));
});

const autumnLink = document.querySelector("#autumn");
autumnLink.addEventListener("click", () => {
    createCard(templePhotos.filter(photo => photo.season.includes("Autumn")));
});

const winterLink = document.querySelector("#winter");
winterLink.addEventListener("click", () => {
    createCard(templePhotos.filter(photo => photo.season.includes("Winter")));
});

function createCard(filteredPhotos) {
    document.getElementById("grid").innerHTML = "";
    filteredPhotos.forEach(photo => {
        let card = document.createElement("section");
        let img = document.createElement("img");
        let month = document.createElement("h2");
        let season = document.createElement("p");
        let location = document.createElement("p");
        let hWindow = document.createElement("div");
        const closeBtn = document.createElement("button");
        const quoteText = document.createElement("p");

        hWindow.classList.add("windowContent");

        closeBtn.type = "button";
        closeBtn.classList.add("close-btn");
        closeBtn.setAttribute("aria-label", "Close popup");
        closeBtn.textContent = "x";

        // month.textContent = `${photo.month}`;
        month.textContent = photo.month;
        quoteText.textContent = photo.quote;
        // hWindow.textContent = `${photo.quote}`;
        // season.textContent = `Season: ${photo.season}`;
        location.textContent = `Location: ${photo.location}`;

        img.setAttribute("src", photo.imgLocation);
        img.setAttribute("alt", `Temple of the Church of Jesus Christ of Latter-day Saints`);
        img.setAttribute("loading", "lazy");
        img.setAttribute("width", "275");
        img.setAttribute("height", "275");
        card.appendChild(img);
        card.appendChild(month);
        // card.appendChild(season);
        card.appendChild(location);
        card.appendChild(hWindow);
        hWindow.appendChild(closeBtn);
        hWindow.appendChild(quoteText);

        document.querySelector("#grid").append(card);

        card.addEventListener("click", () => {
            card.classList.toggle("is-open");
            console.log("card clicked! current classes on card:", card.className);
        })

        closeBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            card.classList.remove("is-open");
        })
    })
};
