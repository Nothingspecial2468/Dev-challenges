const registerForm = document.querySelector('.register-form');
const nameInput = document.getElementById('name');
const email = document.getElementById('email');
const summaryName = document.getElementById('summary-name');
const summaryEmail = document.getElementById('summary-email');
const summaryTopics = document.getElementById('summary-topics');
const formSteps = document.querySelectorAll('.form-step');
const topicBtn = document.querySelectorAll('.topic-btn');
const topicError = document.getElementById('topic-error');
const successMessage = document.getElementById('success-message');

registerForm.addEventListener('submit', (e)=>{
    e.preventDefault();

    if(formSteps[2].classList.contains('active')){
        successMessage.hidden = false;
        return;
    }

    if(formSteps[0].classList.contains('active')){
        nameInput.value = nameInput.value.trim();
        email.value = email.value.trim();
    }

    if(!nameInput.reportValidity() || !email.reportValidity()){
        return;
    }

    formSteps[0].hidden = true;
    formSteps[0].classList.remove('active');
    formSteps[1].hidden = false;
    formSteps[1].classList.add('active');


    if(!formSteps[1].classList.contains('active')){
        return;
    }

    const selectedTopics = Array.from(topicBtn)
    .filter(btn => btn.getAttribute('aria-pressed') === 'true');

    if(selectedTopics.length === 0){
        topicError.hidden = false;
        return;
    }

    summaryName.textContent = nameInput.value;
    summaryEmail.textContent = email.value;
    summaryTopics.replaceChildren(
        ...selectedTopics.map(btn => {
            const topic = document.createElement('li');
            topic.textContent = btn.textContent.trim();
            return topic;
        })
    );

    formSteps[1].hidden = true;
    formSteps[1].classList.remove('active');
    formSteps[2].hidden = false;
    formSteps[2].classList.add('active');
});

topicBtn.forEach(btn => {
    btn.addEventListener('click', ()=>{
        const selected = btn.getAttribute('aria-pressed') === 'true';
        btn.setAttribute('aria-pressed', !selected);
        topicError.hidden = true;
    });
});
