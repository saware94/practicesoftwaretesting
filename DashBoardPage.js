import{expect} from '@playwright/test'
class DashBoardpage{
constructor(page){
    this.page=page;
    this.sort=page.locator(".form-select");
    //this.slidar="(//span[@role='slider'])[2]";
    this.hammerCheckbox="(//input[@type='checkbox'])[2]";
    this.wrenchCheckbox="(//input[@type='checkbox'])[4]";
    this.screwCheckbox="(//input[@type='checkbox'])[5]";
    this.handTool="//h5[normalize-space()='Claw Hammer with Shock Reduction Grip']";
    this.adddProduct="#btn-increase-quantity";
    this.AddToCart="#btn-add-to-cart";
    this.cart="#lblCartCount";
    this.itemName=".product-title";
    this.price="(//td[@class='col-md-2 text-end'])[1]"




}

async gotoPage(){
    await this.page.goto("https://practicesoftwaretesting.com/");
}

async sortByHighToLow(){
    await this.sort.selectOption('Price (High - Low)');

}

/*async sliderPrice(page){

 const priceSlider = page.locator("(//span[@role='slider'])[2]");

  await expect(priceSlider).toBeVisible();

  // Set the slider value to 200
  await priceSlider.evaluate((slidar) => {
    slidar.value = '200';
    slidar.dispatchEvent(new Event('input', { bubbles: true }));
    slidar.dispatchEvent(new Event('change', { bubbles: true }));
  });

  // Optional: verify value is set
  await expect(priceSlider).toHaveValue('200');
}*/

async category(){
await this.page.locator(this.hammerCheckbox).check();
await this.page.locator(this.screwCheckbox).check();
await this.page.locator(this.wrenchCheckbox).check();
}
 async openClawHammerProduct() {
    await this.page.locator(this.handTool).click();
    
  }
 async setQuantity(qty) {
const addToCartBtn=await this.page.locator(this.adddProduct);
  
  for(let i=0;i<3;i++){
    await addToCartBtn.click();
  }
}

async cartButton(){
  await this.page.locator(this.AddToCart).click();
  await this.page.locator(this.cart).click();
}

async itemInCart() {
  const itemNameLocator = this.page.locator(this.itemName);

  const productName = await itemNameLocator.innerText();
  console.log(productName);

  await expect(itemNameLocator)
    .toHaveText("Claw Hammer with Shock Reduction Grip");
}

async priceOfProduct() {
  const priceNameLocator = this.page.locator(this.price);

  const priceName = await priceNameLocator.innerText();
  console.log(priceName);

  await expect(priceNameLocator)
    .toHaveText("$13.41");
}




}
module.exports=DashBoardpage;