const fs = require('fs');

const path = 'c:/Users/hp/Desktop/Khalid_Bin_Walid__School_Posters/KhalidWebsite/Index.html';

let content = fs.readFileSync(path, 'utf8');

// Reduce Hero heading
content = content.replace('text-6xl md:text-8xl lg:text-9xl', 'text-5xl md:text-6xl lg:text-7xl');

// Reduce all section headings
content = content.replace(/text-5xl md:text-6xl/g, 'text-4xl md:text-5xl');

// Reduce Principal Message heading
content = content.replace('text-4xl md:text-5xl', 'text-3xl md:text-4xl'); // First instance of this after the above will be the original text-4xl md:text-5xl. Actually let's just do a blanket regex:
// No, let's just use exact match since the previous replace might affect it if they overlap.

// Reduce large paddings
content = content.replace(/py-28/g, 'py-20');
content = content.replace(/py-32/g, 'py-20');

// Reduce hero subtitle
content = content.replace('text-xl md:text-2xl', 'text-lg md:text-xl');

// Reduce bento grid gap slightly from gap-10 to gap-8
content = content.replace(/gap-10/g, 'gap-8');

fs.writeFileSync(path, content, 'utf8');
console.log('Scale reduced successfully');
