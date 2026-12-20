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


const drawings = [
    {
        title: "Joseon Couple Sealing",
        scripture: "the power of the Lamb of God...descended upon...the covenant people of the Lord, who were scattered upon all the face of the earth; and they were armed with righteousness and with the power of God in great glory.  1 Nephi 14:14",
        imgLocation: "images/sealing.webp",
        alt: "Illustration of Joseon era couple waiting for their sealing at the main entrance of the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },

    {
        title: "Joseon Families Rejoice!",
        scripture: "Make a joyful noise unto the Lord, all ye lands. Serve the Lord with gladness: come before his presence with singing.  Psalm 100:1-2",
        imgLocation: "images/rejoice.webp",
        alt: "Drawing of Joseon families celebrating their performed ordinances at the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints",
    },

    {
        title: "Joseon Family Waiting",
        scripture: "I am able to do mine own work; ...For behold, I am God; and I am a God of miracles...  2 Nephi 27:21, 23.",
        imgLocation: "images/wait.webp",
        alt: "A Joseon era family awaits their proxy ordinances at the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints",
    },
    {
        title: "Spring at Seoul Temple",
        scripture: "For behold, this life is the time for men to prepare to meet God; yea, behold the day of this life is the day for men to perform their labors.  Alma 34:32",
        imgLocation: "images/spring.webp",
        alt: "Illustration of blooming magnolia treese at the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },
    {
        title: "A Joseon Divine Daughter",
        scripture: "My words are sure and shall not fail. … But all things must come to pass in their time.  Doctrine and Covenants 64:31–32",
        imgLocation: "images/sorrow.webp",
        alt: "Drawing of a Joseon era young woman weeps on the grassy plateau outside the Seoul Korea Temple of the Church of Jesus Christ of Latter- day Saints",
    },

    {
        title: "Think Celestial!",
        scripture: "Always be joyful. Never stop praying. Be thankful in all circumstances, for this is God’s will for you who belong to Christ Jesus. Do not stifle the Holy Spirit.  1 Thessalonians 5: 16 - 19 (NLT)",
        imgLocation: "images/think.webp",
        alt: "An illustration montage of various perspectives of Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints surrounding the words, Think Celestial"
    }

];

function createCard(filteredDrawings) {
    document.getElementById("illustration-grid").innerHTML = "";
    filteredDrawings.forEach(drawing => {
        let card = document.createElement("section");
        let img = document.createElement("img");
        let title = document.createElement("h2");
        let hWindow = document.createElement("div");
        const closeBtn = document.createElement("button");
        const scriptureText = document.createElement("p");

        hWindow.classList.add("windowContent");

        closeBtn.type = "button"; // so it's not mistaken for a submit button
        closeBtn.classList.add("close-btn");
        closeBtn.setAttribute("aria-label", "Close popup"); // "Close popup" is an accessible name for screen readers
        closeBtn.textContent = "x";

        // title.textContent = `${drawing.title}`; // not as clean as line 78        
        title.textContent = drawing.title;
        scriptureText.textContent = drawing.scripture;
        // hWindow.textContent = `${drawing.scripture}`;

        img.setAttribute("src", drawing.imgLocation);
        img.setAttribute("alt", `${drawing.alt}`);
        img.setAttribute("loading", "lazy");
        // img.setAttribute("width", "275"); moved this to css
        // img.setAttribute("height", "344"); 
        hWindow.appendChild(closeBtn);
        hWindow.appendChild(scriptureText);

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(hWindow);
        document.querySelector("#illustration-grid").append(card);

        card.addEventListener("click", () => {
            card.classList.toggle("is-open");
            console.log("card clicked! current classes on card:", card.className);
        })

        closeBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            card.classList.remove("is-open");

        });
    });
};


const dWide = [
    {
        title: "Praise Ye the Lord",
        scripture: "Let the dead speak forth anthems of eternal praise to the King Immanuel, who hath ordained, before the world was, that which would enable us to redeem them out of their prison; for the prisoners shall go free. D&C 128:22",
        imgLocation: "images/music-wide.webp",
        alt: "Illustration of Joseon era couple playing music at the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints"
    },

    {
        title: "Joseon Families Live the Gospel",
        scripture: "Be strong in the Lord and in his mighty power. Put on all of God’s armor so that you will be able to stand firm... Ephesians 6:10-11 (NLT)",
        imgLocation: "images/teach.webp",
        alt: "Drawing of Joseon families teaching and discussing temple doctrinal truths at the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints",
    },

    {
        title: "Come Unto Me",
        scripture: "And we know that God causes everything to work together for the good of those who love God and are called according to his purpose for them. For God knew his people in advance, and he chose them to become like his Son, so that his Son would be the firstborn among many brothers and sisters. Romans 8:29-29 (NLT)",
        imgLocation: "images/run.webp",
        alt: "A Joseon era family run to the Savior at the Seoul Korea Temple of the Church of Jesus Christ of Latter-day Saints",
    }

];

function createCardWide(filteredWide) {
    document.getElementById("wide-grid").innerHTML = "";
    filteredWide.forEach(drawing => {
        let card = document.createElement("section");
        let img = document.createElement("img");
        img.classList.add("wide-img")
        let title = document.createElement("h2");
        let hWindow = document.createElement("div");
        hWindow.classList.add("windowContent");
        title.textContent = `${drawing.title}`;
        hWindow.textContent = `${drawing.scripture}`;
        img.setAttribute("src", drawing.imgLocation);
        img.setAttribute("alt", `${drawing.alt}`);
        img.setAttribute("loading", "lazy");
        // img.setAttribute("width", "275"); moved this to css
        // img.setAttribute("height", "344"); 
        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(hWindow);
        document.querySelector("#wide-grid").append(card);
        card.addEventListener("click", () => {
            card.classList.toggle("is-open");
            // console.log("card clicked! current classes on card:", card.className);

        })
    })
};

createCard(drawings);
createCardWide(dWide);


