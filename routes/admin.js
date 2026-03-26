const express = require("express");
const exe = require("../conn")
const route = express.Router();


route.get("/",function(req,res){
    res.render("admin/index.ejs");
})

route.get("/about_company",async function(req,res){
var sql = `SELECT * FROM about_company`;
var about_company = await exe(sql);

var obj ={"about_company":about_company}

res.render("admin/about_company.ejs",obj);
});

route.post("/save_company",async function(req,res){
    var d = req.body;
    var sql = `UPDATE  about_company SET 
    company_name = '${d.company_name}',
    company_address = '${d.company_address}',
    company_mobile = '${d.company_mobile}',
     company_email = '${d.company_email}',
      company_what = '${d.company_what}',
       instagram = '${d.instagram}',
       youtube = '${d.youtube}',
       facebook = '${d.facebook}',
       twitter = '${d.twitter}'
       WHERE about_company_id = 1`

       var data = await exe(sql);

res.redirect("/admin/about_company");
});

route.get("/banner", async function(req, res){
    var banner = await exe(`SELECT * FROM banner`);
    
    res.render("admin/banner.ejs",{ "banner": banner });
    
});

route.post("/save_banner",async function(req,res){
var d = req.body;
//part 1
var banner_image = Date.now()+req.files.banner_image.name;
req.files.banner_image.mv("public/upload/"+banner_image);

//part 2
var sql = `INSERT INTO banner(banner_title,banner_details,button_text,button_url,banner_image)
VALUES('${d.banner_title}','${d.banner_details}','${d.button_text}','${d.button_url}','${banner_image}')`;
var data = await exe(sql)

    res.redirect("/admin/banner");

})


route.get("/delete/:id",async function(req,res){
    var data = await exe(`DELETE  FROM banner WHERE banner_id ='${req.params.id}'`);
    res.redirect("/admin/banner")
   
})
route.get("/edit/:id",async function(req,res){
var sql= await exe(`SELECT * FROM banner WHERE banner_id = '${req.params.id}'`);

var obj ={"info":sql[0]};
res.render("admin/banner_edit.ejs",obj);
});

route.post("/update_banner",async function (req,res){
    var d = req.body;

    if(req.files && req.files.banner_image){
        var banner_image = Date.now()+req.files.banner_image.name;
        req.files.banner_image.mv("public/upload/"+banner_image);

        var sql =   `UPDATE banner SET banner_image ='${banner_image}' WHERE banner_id ='${d.banner_id}'`;

        var data = await exe(sql);
    }
    var sql  = `UPDATE banner SET
    banner_title='${d.banner_title}',
    banner_details='${d.banner_details}',
    button_text='${d.button_text}',
    button_url='${d.button_url}'    
   WHERE banner_id ='${d.banner_id}'`;

   var data = await exe(sql)
res.redirect("/admin/banner");
});

route.get("/category",async function(req,res){

  var category = await exe(`SELECT * FROM category`)
    res.render("admin/category.ejs", {"category":category});
});

route.post("/save_category",async function(req,res){
    var d = req.body;
    var data = await exe(`INSERT INTO category (category_name) VALUES('${d.category_name}')`)

res.redirect("/admin/category");
});

route.get("/delete_category/:id",async function(req,res){
    var data = await exe(`DELETE  FROM category WHERE category_id ='${req.params.id}'`);
    res.redirect("/admin/category")
   
})

route.get("/edit_category/:id",async function(req,res){
    var id = req.params.id;
    var data = await exe (`SELECT * FROM category WHERE category_id = '${id}'`);

    
res.render("admin/edit_category.ejs",{"category":data[0]});
});

route.post("/update_category",async function (req,res){

    var d = req.body;
    var sql = `UPDATE category SET 
    category_name = '${d.category_name}'
    WHERE category_id ='${d.category_id}'`;

    var data = await exe(sql);
    res.redirect("/admin/category");
});

route.get("/add_product",function(req,res){
res.render("admin/add_product.ejs");
});

route.get("/all_product",function(req,res){
res.render("admin/all_product.ejs");
});

module.exports = route;



// CREATE TABLE banner(
//     banner_id INT PRIMARY KEY AUTO_INCREMENT,
//     banner_title VARCHAR(100),
//     banner_details TEXT,
//     button_text  VARCHAR(100),
// button_url TEXT,
// banner_image TEXT
// );

// CREATE TABLE category(
//     category_id INT PRIMARY KEY AUTO_INCREMENT;
//     category_name VARCHAR (50);
// )