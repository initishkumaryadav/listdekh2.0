require('dotenv').config()
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const nodemailer = require('nodemailer');
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const app = express();
const iit = require("./models/iit");
const iiit = require("./models/iiit");
const gfti = require("./models/gfti");
const nit = require("./models/nit");
const csabiiit = require("./models/csabiiit");
const csabgfti = require("./models/csabgfti");
const csabnit = require("./models/csabnit");
const UserRank = require("./models/user");
const upcollege = require("./models/upcolleges");
const wbjeecollege = require("./models/wbjeecolleges");
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true, limit: "100mb" }));
const bodyParser = require('body-parser');
app.use(express.json());
app.use(express.json({ limit: "100mb" }));
app.use(methodOverride("_method"));
const mongoURI = process.env.MONGO_URI;
main()
.then(()=>{
  console.log("MongoDB Connection Successfull!!")
})
.catch((err)=>console.log(err));
async function main(){
  await mongoose.connect(mongoURI);
}
app.get("/", (req, res) => res.render("home"));
app.get("/home", (req, res) => res.render("home"));
app.get("/colleges", (req, res) => res.render("colleges"));
app.get("/Universities", (req, res) => res.render("Universities"));
app.get("/help", (req, res) => res.render("contact"));
app.get("/listdekh", (req, res) => res.render("rankform"));

app.post("/print", async (req, res) => {
  const data = req.body.user;
  const { name, gender, category, quota } = data;
  
  let advRank = parseInt(data.advRank);
  const mainRank = parseInt(data.mainRank);
  
  if (isNaN(advRank)) {
    advRank = 100000;
  }
  
  const newUser = new UserRank({ name, category, gender, advRank, mainRank });
  await newUser.save();
  
  const matchQuery = {
    Gender: gender,
    SeatType: category,
    ...(quota && { Quota: { $regex: new RegExp(quota, "i") } })
  };
  
  const iitlist = await iit
    .find({ ...matchQuery, ClosingRank: { $gte: advRank } })
    .sort({ ClosingRank: 1 });
  
  const nitlist = await nit.find({ ...matchQuery, ClosingRank: { $gte: mainRank } });
  const iiitlist = await iiit.find({ ...matchQuery, ClosingRank: { $gte: mainRank } });
  const gftilist = await gfti.find({ ...matchQuery, ClosingRank: { $gte: mainRank } });
  
  const allListings = [...iitlist, ...nitlist, ...iiitlist, ...gftilist].sort(
    (a, b) => a.ClosingRank - b.ClosingRank
  );
  const seen = new Set();
  const dedupedListings = allListings.filter(item => {
    const key = `${item.Institute}-${item.AcademicProgram}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  
  res.render("print", { allListings: dedupedListings });
  
});
const createCollegeRoute = (college, model) => {
  app.get(`/${college}`, (req, res) => {
    res.render("collegewiselist", { advRank: "", category: "", gender: "", allListings: [], noResults: false, college });
  });

  app.post(`/${college}`, async (req, res) => {
    const { advRank, category, gender } = req.body;
    const matchQuery = {
      ...(gender && { Gender: gender }),
      ...(category && { SeatType: category }),
      ClosingRank: { $gte: advRank }
    };
    try {
      let allListings = await model.find(matchQuery).sort({ ClosingRank: 1 });
      const seen = new Set();
      allListings = allListings.filter(item => {
        const key = `${item.Institute}-${item.AcademicProgramName}-${item.OpeningRank}-${item.ClosingRank}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });

      res.render("collegewiselist", {
        allListings,
        noResults: allListings.length === 0,
        advRank,
        category,
        gender,
        college
      });
    } catch (err) {
      console.error(`Error fetching ${college.toUpperCase()} data:`, err);
      res.status(500).send("Server error");
    }
  });
};
///===
createCollegeRoute("iits", iit);
createCollegeRoute("nits", nit);
createCollegeRoute("iiits", iiit);
createCollegeRoute("gftis", gfti);
app.post("/printlist", (req, res) => {
  let finalList = [];
  try {
    if (req.body.finalList) {
      finalList = JSON.parse(req.body.finalList);
    } else {
      throw new Error("Missing finalList");
    }
    res.render("printPage", { finalList });
  } catch (err) {
    console.error("Error parsing finalList:", err);
    res.status(400).send("Invalid list data.");
  }
});
app.get("/csablistdekh", (req, res) => {
  res.render("rankformcsab");
});

app.post("/printcsab", async (req, res) => {
  const data = req.body.user;
  const { name, gender, category, quota } = data;
  const mainRank = parseInt(data.mainRank);

  const newUser = new UserRank({ name, category, gender, mainRank });
  await newUser.save();

  const matchQuery = {
    Gender: gender,
    SeatType: category,
    ...(quota && { Quota: { $regex: new RegExp(quota, "i") } })
  };

  const nitlist = await csabnit.find({ ...matchQuery, ClosingRank: { $gte: mainRank } });
  const iiitlist = await csabiiit.find({ ...matchQuery, ClosingRank: { $gte: mainRank } });
  const gftilist = await csabgfti.find({ ...matchQuery, ClosingRank: { $gte: mainRank } });

  const allListings = [...nitlist, ...iiitlist, ...gftilist].sort((a, b) => a.ClosingRank - b.ClosingRank);
  const seen = new Set();
  const dedupedListings = allListings.filter(item => {
    const key = `${item.Institute}-${item.AcademicProgram}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  res.render("print", { allListings: dedupedListings });
});
const PORT = 6060;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/home`);
});
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailToOwner = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_TO,
    subject: `New Feedback from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nFeedback:\n${message}`,
  };

  transporter.sendMail(mailToOwner, (error, info) => {
    if (error) {
      console.error('Error sending feedback:', error);
      res.send('Error sending feedback.');
    } else {
      res.send('Thank you for your feedback!');
    }
  });
  res.redirect("/home");}
);
//=====upcolleges=====
app.get("/upcolleges", (req, res) => {
  res.render("upcolleges");
});
app.post("/printupcolleges", async (req, res) => {
  const data = req.body.user;
  const { name, gender, category, quota } = data;
  const mainRank = parseInt(data.mainRank);
  const newUser = new UserRank({ name, category, gender, mainRank });
  await newUser.save();
  // console.log(newUser);
  const matchQuery = {
    Gender: gender,
    SeatType: category,
    ...(quota && { Quota: { $regex: new RegExp(quota, "i") } })
  };
  const uplist = await upcollege.find({ ...matchQuery, ClosingRank: { $gte: mainRank } });
  // console.log(uplist);
  const allListings = uplist.sort((a, b) => a.ClosingRank - b.ClosingRank);
  const seen = new Set();
  const dedupedListings = allListings.filter(item => {
    const key = `${item.Institute}-${item.AcademicProgram}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  res.render("print", { allListings: dedupedListings });
});

//=====WBJEE======
// app.get("/wbjeecolleges", (req, res) => {
//   res.render("wbjeecolleges");
// });
// app.post("/printwbjeecolleges", async (req, res) => {
//   try {
//     const data = req.body.user || {};
//     const { name, category, SeatType, rank } = data;
//     const Rank = parseInt(rank);

//     if (isNaN(Rank)) {
//       return res.status(400).send("Invalid rank provided");
//     }

//     // Build query with case-insensitive regex for Gender and SeatType
//     const matchQuery = {
//       ClosingRank: { $gte: Rank }
//     };

//     if (category && category.trim()) {
//       matchQuery.Gender = { $regex: new RegExp(category.trim(), "i") };
//     }

//     if (SeatType && SeatType.trim()) {
//       matchQuery.SeatType = { $regex: new RegExp(SeatType.trim(), "i") };
//     }

//     console.log("Match Query:", matchQuery);

//     // Query DB
//     const uplist = await wbjeecollege.find(matchQuery);

//     // Sort by ClosingRank ascending
//     const allListings = uplist.sort((a, b) => a.ClosingRank - b.ClosingRank);

//     // Deduplicate by Institute + AcademicProgram
//     const seen = new Set();
//     const dedupedListings = allListings.filter(item => {
//       const key = `${item.Institute}-${item.AcademicProgram}`;
//       if (seen.has(key)) return false;
//       seen.add(key);
//       return true;
//     });

//     console.log("Filtered Listings:", dedupedListings.length);

//     // Render results page
//     res.render("print", { allListings: dedupedListings });
//   } catch (error) {
//     console.error("Error in /printwbjeecolleges:", error);
//     res.status(500).send("Internal Server Error");
//   }
// });



