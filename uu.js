document.getElementById('revealBtn').addEventListener('click', function() {
    const proposal = document.getElementById('proposal');
    proposal.classList.remove('hidden');
    this.style.display = 'none'; // Hide the button after clicking
});