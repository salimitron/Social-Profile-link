const myProfileData = {
  name: "Jessica Randall",
  location: "London , United Kingdom",
  bio: '"Front-end developer and avid reader."',
  avatar: "./assets/images/avatar-jessica.jpeg",
  links: [
    { label: "GitHub", url: "https://github.com/yourusername" },
    { label: "Frontend Mentor", url: "https://www.frontendmentor.io/profile/yourusername" },
    { label: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
    { label: "X", url: "https://x.com/yourusername" },
  ]
};
document.getElementById("img").src = myProfileData.avatar;
document.getElementById("name").innerHTML = myProfileData.name;
document.getElementById("location").innerHTML = myProfileData.location;
document.getElementById("bio").innerHTML = myProfileData.bio;
 
document.getElementById("github").href =myProfileData.Links[0].url;
document.getElementById("FrondEndMentor").href =myProfileData.Links[1].url;
document.getElementById("linkedin").href =myProfileData.Links[2].url;
document.getElementById("twitter").href =myProfileData.Links[3].url;