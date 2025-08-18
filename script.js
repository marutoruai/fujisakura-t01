document.addEventListener('DOMContentLoaded', function () {

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');
            // Close all other items
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });
            // Open the clicked item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // Reservation Form Validation and Submission
    const form = document.getElementById('reservation-form');
    const modal = document.getElementById('thank-you-modal');
    const closeButton = document.querySelector('.close-button');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (form.checkValidity()) {
            // Show thank you modal
            modal.style.display = 'flex';

            // TODO: Send GA4 event
            // if (typeof gtag === 'function') {
            //     gtag('event', 'generate_lead', {
            //         'event_category': 'form_submission',
            //         'event_label': '先行予約'
            //     });
            // }

            console.log('Form submitted successfully!');
            // form.reset(); // Optional: reset form after submission
        } else {
            // HTML5 validation will show messages
            console.log('Form validation failed.');
        }
    });

    // Close modal
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = 'none';
        }
    });
});
