const {test}=require("@playwright/test");
const DashBoardPage= require("../pages/DashBoardPage");

test("Url of the page", async({page})=>{
 const dashboardpage=new DashBoardPage(page);
 
 await dashboardpage.gotoPage();
 await dashboardpage.sortByHighToLow();
 //await dashboardpage.sliderPrice();
 await dashboardpage.category();
 await dashboardpage.openClawHammerProduct();
 await dashboardpage.setQuantity();
 await dashboardpage.cartButton();
 await dashboardpage.itemInCart();
 await dashboardpage.priceOfProduct()
 await page.pause();






});
