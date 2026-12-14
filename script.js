// Set this to the address that should receive session enquiries.
const contactEmail = "";

const opening = document.querySelector(".opening");
const skipIntro = document.querySelector(".opening-skip");
const openingFinal = document.querySelector(".opening-final");

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  skipIntro.hidden = false;
  skipIntro.addEventListener("click", () => {
    opening.classList.add("opening-skipped");
    skipIntro.hidden = true;
  });
  openingFinal.addEventListener("animationend", (event) => {
    if (event.animationName === "opening-reveal") skipIntro.hidden = true;
  });
}

const form = document.querySelector("#enquiry-form");
const formNote = document.querySelector("#form-note");

if (contactEmail) {
  formNote.textContent = "This opens an email draft in your email app for you to review and send.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = `Civic sense session enquiry — ${data.get("organisation")}`;
  const body = [
    `Hello Naagrik,`,
    "",
    `I'd like to enquire about hosting a civic sense session.`,
    "",
    `Name: ${data.get("name")}`,
    `Organisation or community: ${data.get("organisation")}`,
    `Audience: ${data.get("audience")}`,
    `Additional details: ${data.get("details") || "Not provided"}`,
    "",
    "Thank you!",
  ].join("\n");
  window.location.href = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
