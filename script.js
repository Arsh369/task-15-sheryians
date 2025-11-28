const users = [
  {
    fullName: "Arjun Mehta",
    image: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1",
    profession: "Full Stack Developer",
    description: "Passionate MERN stack developer who builds scalable, modern web applications.",
    tags: ["JavaScript", "React", "Node.js", "MongoDB"]
  },
  {
    fullName: "Simran Kaur",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    profession: "UI/UX Designer",
    description: "Creative and detail-oriented designer focused on user-friendly interfaces.",
    tags: ["Figma", "UI Design", "Wireframing", "Prototyping"]
  },
  {
    fullName: "Rohan Verma",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
    profession: "Data Scientist",
    description: "Data enthusiast who turns raw data into meaningful insights.",
    tags: ["Python", "Machine Learning", "Pandas", "TensorFlow"]
  },
  {
    fullName: "Neha Sharma",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    profession: "Digital Marketer",
    description: "Expert in SEO, social media marketing, and brand strategy.",
    tags: ["SEO", "Content Marketing", "Branding", "Analytics"]
  },
  {
    fullName: "Kabir Singh",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6",
    profession: "Mobile App Developer",
    description: "Android/iOS developer focused on sleek UI and performance.",
    tags: ["Flutter", "Dart", "Firebase", "Android"]
  }
];

let string = "";
users.forEach((elem) => {
  string =
    string +
    `<div class="card">
            <img src=${elem.image} alt="img">
            <h1>${elem.fullName}</h1>
            <h2>${elem.profession
            }</h2>
            <h3>${elem.description}</h3>
            <p>${elem.tags}</p>
        </div>`;
});
const body = document.querySelector("body");
const main = document.createElement("main");
main.innerHTML = string;
body.appendChild(main);
