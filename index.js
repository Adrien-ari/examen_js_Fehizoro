async function getMessages() {
  try {
    const response = await fetch(
      "json.json"
    );
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    const data = await response.json();
    console.log("Données reçues :", data);
    data.forEach((element) => {
      let détails = element;
      let objet = `<div class = 'données'><p class = 'all'>${element["content"]}: ${element["user"]["name"]}</p></div>`;
      document.getElementById(
        "messages"
      ).innerHTML += `<hr></hr>${objet}<hr></hr>`;
      document.querySelectorAll(".all").forEach((text) => {
        text.addEventListener("click", function () {
          alert(détails);
        });
      });
    });
  } catch (error) {
    console.error("Erreur :", error);
  }
}
getMessages();

async function NouveauMessages() {
  try {
    const response = await fetch("json.json");
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    let ind = 375;
    let content = document.querySelector("contenuMess").textContent;
    let userId = document.querySelector("userID").textContent;
    let name = document.querySelector("name").textContent;
    let username = document.querySelector("username").textContent;

    let newmessage = {
      id: ind + 1,
      content: content,
      userId: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      user: {
        id: userId,
        name: name,
        userName: username,
      },
    };

    document.querySelector('btnEnvoie').addEventListener("click", () => {
      fetch("json.json", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newmessage),
      })
        .then((res) => {
          if (!res.ok) throw new Error("Erreur lors de l'ajout");
          return res.json();
        })
        .then((data) => {
          console.log("Message ajouté :", data);
          // Actualiser l'affichage si besoin
        })
        .catch((err) => console.error(err));
    });
  } catch (error) {
    console.error("Erreur :", error);
  }
}
// {
//   "id": 7,
//   "content": "À bientôt!",
//   "userId": 2,
//   "createdAt": "2025-08-11T20:48:56.000Z",
//   "updatedAt": "2025-08-11T20:48:56.000Z",
//   "user": {
//     "id": 2,
//     "name": "Bob Dupont",
//     "username": "bob_d"
//   }
// },
