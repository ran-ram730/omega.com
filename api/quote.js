export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const quotes = [
    { id: 1, text: "Sapne wo nahi jo neend mein aaye, sapne wo hain jo neend na aane dein.", author: "APJ Abdul Kalam" },
    { id: 2, text: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House" },
    { id: 3, text: "Koshish karne walon ki kabhi haar nahi hoti.", author: "Harivansh Rai Bachchan" }
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  res.status(200).json({
    status: "success",
    developer: "Vinay",
    data: randomQuote
  });
}
