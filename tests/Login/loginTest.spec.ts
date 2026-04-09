import{test, expect} from "@playwright/test";
import { LoginAction } from "../../src/action/loginAction";
import loginData from "../../src/testdata/login.json";

test.beforeEach(async ({page})  =>{


await page.goto(loginData.baseUrl);
});








test('Tc01 - Valid user should login succesfully', async ({page})  =>{

const loginAction= new LoginAction( page );
await loginAction.login(loginData.validUser.username, loginData.validUser.password);
await expect(page).toHaveTitle(loginData.PageTile);



});


test('Tc02 - locked  user should  not login succesfully', async ({page})  =>{

const loginAction= new LoginAction( page );
await loginAction.login(loginData.LockedUser.username, loginData.LockedUser.password);
const errorMessage = await loginAction.getErrorMessage();
await expect(errorMessage).toHaveText(loginData.LockedUser.errorMessage);

});


test('Tc03 - InvaildUser user should login succesfully', async ({page})  =>{
const loginAction = new LoginAction(page);
await loginAction.login(loginData.InvaildUser.username, loginData.InvaildUser.password);






});