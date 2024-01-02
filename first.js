const quotes = ["Sometimes the quietest moments carry the loudest truths.",
"Dreams don’t expire, but they do wait for courage.",
"Not every path needs a destination to be meaningful.",
"You outgrow versions of yourself for a reason.",
"Even small steps rewrite big stories.",
"Uncertainty is just possibility in disguise.",
"What you nurture today shapes who you become tomorrow.",
"Growth often looks like letting go.",
"The way you speak to yourself matters more than you think.",
"Peace isn’t found—it’s practiced."];

const button = document.querySelector("button");
const quote = document.querySelector("h1");
button.addEventListener('click', () => {
    const index = Math.floor(Math.random() * quotes.length);
    quote.textContent = quotes[index];
});