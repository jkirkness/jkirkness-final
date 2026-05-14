function handleForm(event) {
    
    event.preventDefault();

    const name = document.getElementById('name').value;
    const feedback = document.getElementById('feedback');

  
    feedback.innerText = `Thank you, ${name}. Our team will reach out shortly!`;
    feedback.style.color = "#2d6a4f";
    
  
    document.getElementById('contactForm').reset();
    
    return false;
}

function filterTech(category) {
    const items = document.querySelectorAll('.product-box');
    const buttons = document.querySelectorAll('.filter-btn');

    // Update active button state
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase().includes(category)) {
            btn.classList.add('active');
        }
    });

    // Show/Hide items
    items.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}