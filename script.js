const btn = document.getElementById ('btn');
const output = document.getElementById('output');

async function getQuote() {

    try {

        btn.disabled = true;
        const originalText = btn.textContent;
        btn.textContent = 'Loading';
        output.innerHTML = '<em>Fetching a quote...</em>';

        const res = await fetch('https://official-joke-api.appspot.com/random_joke', { 
            cache: 'no-store',
            mode: 'cors'
        });
        
        console.log('Response status:', res.status);
        if (!res.ok) throw new Error (`HTTP ${res.status}`);

        const data = await res.json();
        console.log('Data received:', data);

        output.innerHTML = `

        <p class="quote-text">"${escapeHtml(data.setup)} ${escapeHtml(data.punchline)}"</p>
        
        `;

        btn.textContent = originalText || 'New Quote';

} catch (err) {

    console.error('Error fetching quote:', err);
    console.error('Error message:', err.message);
    output.innerHTML = `<p class= "error"> Couldn't fetch a quote. ${err.message}</p>`;
    btn.textContent = 'Try Again';
} finally {
 
    btn.disabled = false;
}

}

function escapeHtml(s){
    
    return(s||'').replace(/[&<>"']/g, c => (

        {
            '&':'&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[c]);

}

document.addEventListener('DOMContentLoaded', getQuote);
btn.addEventListener('click', getQuote);