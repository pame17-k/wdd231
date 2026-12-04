const params = new URLSearchParams(window.location.search);

const details = document.querySelector("#application-details");

details.innerHTML = `
    <p><strong>Name:</strong> ${params.get("q1")}</p>
    <p><strong>Email:</strong> ${params.get("q2")}</p>
    <p><strong>Message Purpose:</strong> ${params.get("purpose")}</p>
    <p><strong>Message:</strong> ${params.get("q4")}</p>
`;