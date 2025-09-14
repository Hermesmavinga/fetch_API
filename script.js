const UpdatenewUser = {
  active: false,
};

let btn = document.getElementById("save-user-btn");

// Ajout d'un écouteur d'événement
// btn.addEventListener("click", async function () {
//   let response = await fetch("http://localhost:3000/users", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(UpdatenewUser),
//   });
//   let result = await response.json();
//   console.log({ result });
// });

// btn.addEventListener("click", async function () {
//   let response = await fetch("http://localhost:3000/users/5", {
//     method: "PUT",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(UpdatenewUser),
//   });
//   let result = await response.json();
//   console.log({ result });
// });

// btn.addEventListener("click", async function () {
//   let response = await fetch("http://localhost:3000/users/5", {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(UpdatenewUser),
//   });
//   let result = await response.json();
//   console.log({ result });
// });

btn.addEventListener("click", async function () {
  let response = await fetch("http://localhost:3000/users/5", {
    method: "DELETE",
  });
  // let result = await response.json();
  // console.log({ result });
});
