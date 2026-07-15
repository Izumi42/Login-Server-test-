console.log("Test started");

fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        email: "bleh6767@gmail.com",
        password: "676767"
    })
})
.then(async (res) => {
    console.log("Status:", res.status);

    const data = await res.json();
    console.log("Response:", data);
})
.catch((err) => {
    console.log("Error:", err);
});