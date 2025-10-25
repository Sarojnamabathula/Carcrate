async function getMyCars() {
  const token = localStorage.getItem("access");
  const res = await fetch("http://127.0.0.1:8000/api/cars/mycars/", {
    headers: { "Authorization": `Bearer ${token}` }
  });
  return await res.json();
}
