const content = document.getElementById("content");
const homeLink = document.getElementById("homeLink");
const aboutLink = document.getElementById("aboutLink");
const contactLink = document.getElementById("contactLink");

// Function to change active link
function setActive(link) {
    document.querySelectorAll("nav ul li a").forEach(a => a.classList.remove("active"));
    link.classList.add("active");
}

// Home
homeLink.addEventListener("click", () => {
    setActive(homeLink);
    content.innerHTML = `
    <section class="home-section">
        <div class="intro">
            <h1>Hello, I'm <span class="highlight">Your Name</span></h1>
            <p>I'm an aspiring IT professional passionate about technology and innovation.</p>
            <button class="btn">View My Work</button>
        </div>
        <div class="image">
            <img src="https://i.ibb.co/0qkV0Jc/profile.png" alt="Profile">
        </div>
    </section>`;
});

// About
aboutLink.addEventListener("click", () => {
    setActive(aboutLink);
    content.innerHTML = `
    <section class="about-section">
        <h2>About Me</h2>
        <p>Hi! I'm <b>Your Name</b>, currently studying Bachelor of Science in Information Technology. 
        I love exploring new technologies, coding, and solving problems using computers. 
        My dream is to become a successful IT expert and create innovative systems that help people.</p>
    </section>`;
});

// Contact
contactLink.addEventListener("click", () => {
    setActive(contactLink);
    content.innerHTML = `
    <section class="contact-section">
        <h2>Contact Me</h2>
        <p>If you'd like to get in touch, fill out the form below:</p>
        <form>
            <input type="text" placeholder="Your Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea rows="5" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
        </form>
    </section>`;
});
