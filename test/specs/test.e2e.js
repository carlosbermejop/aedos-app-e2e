import {expect, browser, $} from '@wdio/globals';
import {loginPageObjects} from '../pageObjects/login.pageObjects';
import {noticiasPageObjects} from '../pageObjects/noticias.pageObjects';

describe ('Application Login tests', () => {
    it ('should login with valid credentials', async () => {
    await browser.url (`${process.env.BASE_URL}/index.php`);

    await $ (loginPageObjects.elems.usernameInput).setValue (
      process.env.username_cantante
    );
    await $ (loginPageObjects.elems.passwordInput).setValue (
      process.env.password_cantante
    );
    await $ (loginPageObjects.elems.submitBtn).click ();

    await expect (
      $ (noticiasPageObjects.elems.noticiasHeader)
    ).toBeDisplayed ();
  });

  it ('should not login with wrong credentials', async () => {
    console.log (process.env.BASE_URL);
    await browser.url (`${process.env.BASE_URL}/index.php`);

    await $ (loginPageObjects.elems.usernameInput).setValue ('test');
    await $ (loginPageObjects.elems.passwordInput).setValue ('test');
    await $ (loginPageObjects.elems.submitBtn).click ();
    await expect (
      $ (noticiasPageObjects.elems.noticiasHeader)
    ).not.toBeDisplayed ();
  });

  it ('should display an error if not all inputs are completed', async () => {
    console.log (process.env.BASE_URL);
    await browser.url (`${process.env.BASE_URL}/index.php`);

    await $ (loginPageObjects.elems.usernameInput).setValue (
      process.env.username_cantante
    );
    await $ (loginPageObjects.elems.submitBtn).click ();
    const errorMsgDivMsg = await $ (
      loginPageObjects.elems.errorMsgDiv
    ).getText ();

    expect (errorMsgDivMsg).toContain (
      loginPageObjects.messages.incompleteFormMsg
    );

    await expect (
      $ (noticiasPageObjects.elems.noticiasHeader)
    ).not.toBeDisplayed ();
  });
});
