const characters = {
  leon: {
    name: "Leon S. Kennedy",
    /*
        chibi: "images/leon-chibi.png",
        lore: "Leon S. Kennedy is a former rookie police officer who survived the Raccoon City outbreak who ends up working for the government branch committed to fighting bioterrorism.",

        versions: {
            "2 OG": "images/leon-re2.png",
            "2 R": "images/leon-re2-remake.png",
            "4 OG": "images/leon-re4.png",
            "4 R": "images/leon-re4-remake.png",
            "6 OG": "images/leon-re6.png",
            "9": "images/leon-re9.png"
        }
            */
  },

  claire: {
    name: "Claire Redfield",
    /*
        chibi: "images/claire-chibi.png",
        
        lore: "Claire Redfield travels to Raccoon City in search of her brother, Chris.",

        versions: {
            "2 OG": "images/claire-re2.png",
            "2 R": "images/claire-re2-remake.png",
            "CV": "images/claire-code-veronica.png"
        }
            */
  },

  jill: {
    name: "Jill Valentine",
    /*
        chibi: "images/jill-chibi.png",

        lore: "Jill Valentine is a member of S.T.A.R.S. and a survivor of the Raccoon City outbreak. She was kidnapped and experimented on by Albert Wesker, and her current whereabouts are unknown."
        
        versions: {
            "1 OG": "images/jill-re1.png",
            "3 OG": "images/jill-re3.png",
            "3 R": "images/jill-re3-remake.png"
        }
            */
  },
};

const selector = document.getElementById("character-selector");
const image = document.getElementById("character-image");
const name = document.getElementById("character-name");
const description = document.getElementById("character-description");
const versionButtons = document.getElementById("version-buttons");

//create the chibi buttons
Object.entries(characters).forEach(([id, character]) => {
  const button = document.createElement("button");

  button.className = "character-chibi";
  button.dataset.character = id;
  button.setAttribute("aria-label", character.name);

  const chibi = document.createElement("img");
  chibi.src = character.chibi;
  chibi.alt = character.name;

  button.appendChild(chibi);

  button.addEventListener("click", () => {
    selectCharacter(id);
  });

  selector.appendChild(button);
});

//change selected character
function selectCharacter(id) {
  const character = characters[id];

    name.textContent = character.name;
    description.textContent = character.lore;

    document.querySelectorAll(".character-chibi")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.character === id
            );
        });
    versionButtons.innerHTML = "";

    Object.entries(character.versions)
        .forEach(([versionButtons, path], index) => {
            const button = document.createElement("button");
            button.textContent = version;
            button.className = "version-button";

            button.addEventListener("click", () => {
                changeImage(path, button, character.name);
            });
            versionButtons.appendChild(button);

            if (index === 0) {
                changeImage(path, button, character.name);
            }
        });
}

//switch character appearance
function changeImage(path, button, characterName) {

    image.src = path;
    image.alt = characterName;

    document.querySelectorAll(".version-button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
}

//default character
selectCharacter("leon");

//extra animated effect
image.animate(
    [
        { opacity: 0, transform: "translateX(-15px)" },
        { opacity: 1, transform: "translateX(0)" }
    ],
    {
        duration: 400,
        easing: "ease-out"
    }
);








