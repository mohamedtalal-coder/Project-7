function getApi() {
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      var data = JSON.parse(this.responseText);
      var box = data.recipes;
      var myBox = "";
      for (var i = 0; i < box.length; i++) {
          
          var carton = `<div class="col-md-4 text-center mb-4">
              <img src="${box[i].image_url}" class = 'w-100' style = 'height: 350px' >
              <h3>${box[i].title}</h3>
              <h4>${box[i].publisher}</h4>
            </div>`;
            myBox += carton;
      }
      document.querySelector(".test").innerHTML = myBox;
    }
  };
  xhttp.open(
    "GET",
    "https://forkify-api.herokuapp.com/api/search?q=pizza",
    true
  );
  xhttp.send();
}

getApi();
