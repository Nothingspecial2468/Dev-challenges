const author = document.querySelector('h1');
const famousBtn = document.querySelector('.famous-btn');
const inspirationalBtn = document.querySelector('.inspirational-btn');
const quote = document.getElementById('quote');
const randomBtn = document.querySelector('.random-btn');
const shareBtn = document.querySelector('.share-btn');

const famousAuthors = [
    "Albert Einstein", "Mark Twain", "Oscar Wilde", "Steve Jobs", "Maya Angelou", "Walt Disney", "Nelson Mandela", "Abraham Lincoln"
];

const inspirationalTags = [
    "motivation",
    "inspiration",
    "ambition",
    "action",
    "determination",
    "courage",
    "dreams",
    "passion",
    "potential",
    "resilience"
];

let allQuotes = [];

function showRandomQuotes(quotes){
    if(quotes.length === 0){
        quote.textContent = "No quotes available in this category.";
        author.textContent = "";
        return;
    }

    const item = quotes[Math.floor(Math.random() * quotes.length)];
    quote.textContent = `${item.quote}`;
    author.textContent = item.author;
}

async function loadQuotes() {
    try {
        const response = await fetch ("https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/3-javascript/challenges/group_1/data/random-quotes.json");

        if(!response.ok){
            throw new Error(`Request failed: ${response.status}`);
        }

        allQuotes = await response.json();

        if(!Array.isArray(allQuotes) || allQuotes.length === 0){
            throw new Error("The API returned no quotes.");
        }
    
        showRandomQuotes(allQuotes);
    } catch (error) {
        console.error("Could not load quotes:", error);
        quote.textContent = "Could not load quotes. Please try again.";
        author.textContent = "Quotes unavailable";
    }
}

randomBtn.addEventListener('click', ()=> showRandomQuotes(allQuotes));
loadQuotes();

shareBtn.addEventListener('click', async ()=>{
    const text = `"${quote.textContent}" - ${author.textContent}`;

    if(navigator.share){
        try {
            await navigator.share({
                title: "Random Quote",
                text
            });
        } catch (error) {
            if(error.name !== "AbortError"){
                console.log("Could not share the quote:", error);
            }
        }
    }
    else if(navigator.clipboard){
        await navigator.clipboard.writeText(text);
    }
});

famousBtn.addEventListener('click', ()=>{
    const famousQuotes = allQuotes.filter(item=>
        famousAuthors.includes(item.author)
    );
    showRandomQuotes(famousQuotes);
});

inspirationalBtn.addEventListener('click', ()=>{
    const inspirationalQuotes = allQuotes.filter(item=>
        item.tags.some(tag=> inspirationalTags.includes(tag))
    );
    showRandomQuotes(inspirationalQuotes);
});
