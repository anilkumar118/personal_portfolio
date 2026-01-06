$(document).ready(function () {

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top,
        }, 500, 'linear')
    });

    // <!-- emailjs to mail contact form data -->
    $("#contact-form").submit(function (event) {
        emailjs.init("user_TTDmetQLYgWCLzHTDgqxm");

        emailjs.sendForm('contact_service', 'template_contact', '#contact-form')
            .then(function (response) {
                console.log('SUCCESS!', response.status, response.text);
                document.getElementById("contact-form").reset();
                alert("Form Submitted Successfully");
            }, function (error) {
                console.log('FAILED...', error);
                alert("Form Submission Failed! Try Again");
            });
        event.preventDefault();
    });
    // <!-- emailjs to mail contact form data -->

});
document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Portfolio | Anil Kumar";
            $("#favicon").attr("href", "assets/images/ic.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "assets/images/ic.png");
        }
    });


// <!-- typed js effect starts -->
var typed = new Typed(".typing-text", {
    strings: ["Cyber Security ", "Threat Intelligence", "Ethical Hacking", "OSINT", "Web Development"],
    loop: true,
    typeSpeed: 50, 
    backSpeed: 25,
    backDelay: 500,
});
// <!-- typed js effect ends -->

async function fetchData(type = "skills") {
    let response
    type === "skills" ?
        response = await fetch("skills.json")
        :
        response = await fetch("projects.json")
    const data = await response.json();
    return data;
}
function showSkills(id, btn) {
    document.querySelectorAll(".skills-group").forEach(g => g.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));

    document.getElementById(id).classList.add("active");
    btn.classList.add("active");
  }
    
const tabs = document.querySelectorAll(".project-tab");
const cards = document.querySelectorAll(".project-card");
const viewAllBtn = document.getElementById("viewAllBtn");

let currentCategory = "soc";
let expanded = false;

function filterProjects(category) {
  currentCategory = category;

  cards.forEach(card => {
    card.style.display =
      card.dataset.category === category ? "block" : "none";
  });

  expanded = false;
  viewAllBtn.textContent = "View All";
}

// TAB CLICK
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    filterProjects(tab.dataset.filter);
  });
});

// VIEW ALL
window.toggleView = function () {
  expanded = !expanded;

  if (expanded) {
    cards.forEach(card => (card.style.display = "block"));
    viewAllBtn.textContent = "Show Less";
  } else {
    filterProjects(currentCategory);
  }
};

// INITIAL LOAD
filterProjects("soc");
