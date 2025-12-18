let api_key = "9baef0b9aa8b434bafa1311e5169cbe5";

let clicktoShowData = () => {

  let input = document.getElementById("input").value.trim();
  let showUI = document.getElementById("showUI");

  if (!input) {
    alert("Please enter something to search");
    return;
  }

  let api_url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(
    input
  )}&sortBy=publishedAt&apiKey=${api_key}`;

  /* SHOW LOADER (simple HTML like cards) */
  showUI.innerHTML = `
    <div class="d-flex justify-content-center align-items-center"
         style="min-height: 60vh;">
      <div class="spinner-border text-danger" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  `;

  let getApiData = async () => {
    let res = await fetch(api_url);

    if (!res.ok) {
      throw new Error(`Error status: ${res.status}`);
    }

    return await res.json();
  };

  function showNews(articles) {
    showUI.innerHTML = "";

    if (articles.length === 0) {
      showUI.innerHTML =
        "<p class='text-center'>No news found</p>";
      return;
    }

    articles.map((item, index) => {
      showUI.innerHTML += `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4 news-card"
             style="animation-delay: ${index * 0.1}s;">
          <div class="card h-100">
            <img
              src="${item.urlToImage || "https://via.placeholder.com/300"}"
              class="card-img-top"
              style="height:180px; object-fit:cover;"
            />
            <div class="card-body">
              <h5 class="card-title">${item.title}</h5>
              <p class="card-text">
                ${item.description || "No description available"}
              </p>
              <a
                href="${item.url}"
                target="_blank"
                class="btn btn-primary"
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      `;
    });
  }

  getApiData()
    .then((data) => {
      showNews(data.articles);
    })
    .catch((err) => {
      showUI.innerHTML = `
        <p class="text-danger text-center">${err.message}</p>
      `;
    });
};

document
  .getElementById("searchData")
  .addEventListener("click", clicktoShowData);
