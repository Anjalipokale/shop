var express = require("express");
var exe = require("../conn");
var route = express.Router();

route.get("/", async function(req,res){
    
    var about_company = await exe(`SELECT * FROM about_company`);
    var banner = await exe(`SELECT * FROM banner`)
    var obj = {"about_company":about_company[0],
        "banner":banner
    }
    res.render("user/index.ejs",obj);
});

route.get("/about",async function(req,res){
     var about_company = await exe(`SELECT * FROM about_company`);
     var obj = {"about_company":about_company[0]}
    res.render("user/about.ejs",obj);
});

route.get("/shop",async function(req,res){
     var about_company = await exe(`SELECT * FROM about_company`);

    var obj = {"about_company":about_company[0]}
res.render("user/shop.ejs",obj);
});



route.get("/blog",async function(req,res){
     var about_company = await exe(`SELECT * FROM about_company`);

    var obj = {"about_company":about_company[0]}
res.render("user/blog.ejs",obj);
});

route.get("/contact",async function(req,res){
     var about_company = await exe(`SELECT * FROM about_company`);

    var obj = {"about_company":about_company[0]}
    res.render("user/contact.ejs",obj);
})
module.exports = route;