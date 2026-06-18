// Add event listener to button
document.querySelector('#hero button').addEventListener('click', () => {
    // Add animation to button
    document.querySelector('#hero button').classList.add('animate');
    // Redirect to dashboard
    window.location.href = '/dashboard';
});