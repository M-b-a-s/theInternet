import { Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { SecurePage } from "./SecurePage";
import { HorizontalSliderPage } from "./HorizontalSliderPage";
import { CheckboxesPage } from "./CheckBoxesPage";

export default class ManagePage {
    constructor(private readonly page: Page) {}

    // private caches (undefined until first access)
    private _loginPage?: LoginPage;
    private _securePage?: SecurePage;
    private _checkboxesPage?: CheckboxesPage;
    private _horizontalSliderPage?: HorizontalSliderPage;

    // Lazy getters: create the page object only on the first use, then reuses it
    get loginPage(): LoginPage {
        if (!this._loginPage) {
            this._loginPage = new LoginPage(this.page);
        }
        return this._loginPage;
    }

    // same lazy getter code but in one line
    get securePage(): SecurePage {
        return this._securePage ??= new SecurePage(this.page);
    }
    get checkboxesPage(): CheckboxesPage {
        return this._checkboxesPage ??= new CheckboxesPage(this.page);
    }

    get horizontalSliderPage(): HorizontalSliderPage {
        return this._horizontalSliderPage ??= new HorizontalSliderPage(this.page);
    }

}