function mockFetch() {
 return Promise.resolve(
    Array.from({ length: 120 }, () => ({
      serial: "9MSNMF6",
      qrUrl: "/assets/qr_image.svg"
    }))
  );
}

function renderLabels(data) {
  const grid = document.getElementById("label-grid");
  grid.innerHTML = "";

  data.forEach((item) => {
    const el = document.createElement("div");
    el.className = "label";
    el.innerHTML = `
      <div class="label-serial">${item.serial}</div>
      <img class="label-qr" src="${item.qrUrl}" width="45" height="45" alt="" />
      `;
    grid.appendChild(el);
  });

  document.getElementById("label-count").textContent = data.length + " labels";
  document.getElementById("loading-overlay").remove();
}

mockFetch().then(renderLabels);


