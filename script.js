document.addEventListener('DOMContentLoaded', () => {
    
    // BURGER MENU
    const menuBtn = document.getElementById('btn_menu');
    // I CHANGED THIS LINE: It now selects the 'ul' inside '#nav1' to match your CSS
    const myNav = document.querySelector('#nav1 ul'); 
    
    menuBtn.addEventListener('click', () => {
        myNav.classList.toggle('active');
    });
    

    // REVIEWS
    const reviewBox = document.getElementById('review_box');
    const api_link = 'https://randomuser.me/api/?results=2'; 

    const txt_data = [
        "This is the best platform I have ever used. The courses are top-notch!",
        "I learned so much in just 4 weeks. Highly recommend to everyone."
    ];

    async function loadData() {
        try {
            const res = await fetch(api_link);
            const data = await res.json();
            showData(data.results);
        } catch (err) {
            console.log(err);
            reviewBox.innerHTML = '<p>Error loading reviews.</p>';
        }
    }

    function showData(users) {
        reviewBox.innerHTML = ''; 
        
        users.forEach((u, i) => {
            const card = document.createElement('div');
            card.classList.add('review-card');
            
            const myText = txt_data[i];

            card.innerHTML = `
                <div class="info">
                    <img src="${u.picture.medium}" alt="${u.name.first}">
                    <div>
                        <h4>${u.name.first} ${u.name.last}</h4>
                        <p class="role">Student</p>
                    </div>
                </div>
                <p>"${myText}"</p>
            `;
            
            reviewBox.appendChild(card);
        });
    }

    loadData();



    // LOGIN OVERLAY

    const overlay = document.getElementById('modal1');
    const btnOpen = document.getElementById('login_trigger');
    const btnClose = document.getElementById('closed');
    const form1 = document.getElementById('login_form');
    
    btnOpen.addEventListener('click', () => {
        overlay.style.display = 'flex';
    });
    
    btnClose.addEventListener('click', () => {
        overlay.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target == overlay) {
            overlay.style.display = 'none';
        }
    });



    // PASSWORD 

    const eyeBtn = document.getElementById('show_pass');
    const inputPass = document.getElementById('pass_in');
    const openIcon = document.getElementById('eye_open');
    const closeIcon = document.getElementById('eye_close');

    eyeBtn.addEventListener('click', () => {
        const isPassword = inputPass.getAttribute('type') === 'password';

        if (isPassword) {
            inputPass.setAttribute('type', 'text');

            closeIcon.classList.add('hidden');    
            openIcon.classList.remove('hidden'); 
        } else {
            inputPass.setAttribute('type', 'password');

            openIcon.classList.add('hidden');   
            closeIcon.classList.remove('hidden'); 
        }
    });


    // FORM VALIDATION
    const loginBtn = document.querySelector('#login_form button');

    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();

            const email = document.getElementById('email_in').value;
            const password = document.getElementById('pass_in').value;
            const errEmail = document.getElementById('err_email');
            const errPass = document.getElementById('err_pass'); 

            let isValid = true;

            if (!email.includes('@') || !email.includes('.')) {
                if (errEmail) errEmail.textContent = "Invalid email address";
                isValid = false;
            } else {
                if (errEmail) errEmail.textContent = "";
            }

            if (password.length < 6) {
                if (errPass) errPass.textContent = "Password too short";
                isValid = false;
            } else {
                if (errPass) errPass.textContent = "";
            }

            if (isValid) {
                alert('Login Successful!');
                overlay.style.display = 'none';
            }
        });
    }
    

    // REGISRATION

    const regBtn = document.querySelector('#Reg button');


        regBtn.addEventListener('click', () => {
            
            const name = document.getElementById('reg_name').value;
            const email = document.getElementById('reg_email').value;
            const phone = document.getElementById('reg_phone').value;

            const errName = document.getElementById('err_reg_name');
            const errEmail = document.getElementById('err_reg_email');
            const errPhone = document.getElementById('err_reg_phone');

            let isValid = true;


            if (name.length < 3) {
                errName.textContent = "Name must be at least 3 characters";
                isValid = false;
            } else {
                errName.textContent = "";
            }


            if (!email.includes('@') || !email.includes('.')) {
                errEmail.textContent = "Please enter a valid email address";
                isValid = false;
            } else {
                errEmail.textContent = "";
            }

            const numberPattern = /^[0-9]+$/;

            if (!numberPattern.test(phone)) {
                errPhone.textContent = "Phone must contain only numbers";
                isValid = false;
            } else {
                errPhone.textContent = "";
            }

            if (isValid) {
                alert("Registration Successful!");

                document.getElementById('reg_name').value = "";
                document.getElementById('reg_email').value = "";
                document.getElementById('reg_phone').value = "";
            }
        });
    
    
    // SCROLL TOP
    const topBtn = document.getElementById('go_top');
    
    topBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    // COOKIES

    const pop = document.getElementById('cookie_msg');
    const okBtn = document.getElementById('ok_cookie');

    window.addEventListener('load', () => {
        pop.style.display = 'block';
    });

    okBtn.addEventListener('click', () => {
        document.cookie = "cookiesAccepted=true; path=/;";
        pop.style.display = 'none';
    });
});