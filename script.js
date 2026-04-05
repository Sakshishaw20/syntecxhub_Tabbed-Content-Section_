function openTab(tabId) {
    // Remove active class from all content
    const contents = document.querySelectorAll(".tab-content");
    contents.forEach(content => content.classList.remove("active"));

    // Remove active class from buttons
    const buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(btn => btn.classList.remove("active"));

    // Show selected tab
    document.getElementById(tabId).classList.add("active");

    // Activate clicked button
    event.target.classList.add("active");
}