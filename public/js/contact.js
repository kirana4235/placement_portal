document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Success: ' + data.message);
            document.getElementById('contact-form').reset(); // Clear the form
        } else {
            alert('Error: ' + (data.message || 'Something went wrong.'));
        }
    })
    .catch(error => {
        console.error('Error submitting form:', error);
        alert('An error occurred. Please try again later.');
    });
});