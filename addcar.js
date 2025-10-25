async function addCar(brand, name, price, image) {
  const token = localStorage.getItem("access");
  const res = await fetch("http://127.0.0.1:8000/api/cars/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ brand, name, price, image })
  });
  return await res.json();
}
