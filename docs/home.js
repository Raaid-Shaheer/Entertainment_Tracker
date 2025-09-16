//ensure DOM is fully loaded.

document.addEventListener("DOMContentLoaded",()=>{
  const genres = document.querySelectorAll(".genre");
  const preview = document.getElementById("preview");

  genres.forEach(char => {
    char.addEventListener("click",()=>{
      // remove actice from all medium
      genres.forEach(c=> c.classList.remove("active"));
      // add active to selected medium
      char.classList.add("active");
      
      // get data from attributes
      
      const genreName = char.dataset.name;
      const genreImage = char.dataset.img;

      // update preview box
      preview.innerHTML = `
        <img src="${genreImage}" alt="${genreName}">`;

      // show name below preview

      if(!document.getElementById("genreName")){
        const genre1 = document.createElement("p");
        genre1.id ="genreName";
        genre1.style.marginTop="10px";
        genre1.style.fontSize = "2.5rem";
        genre1.style.textShadow= "0 0 10px red";
        preview.insertAdjacentElement("afterend",genre1);
      }

      document.getElementById("genreName").textContent = genreName;

    });
  });
});