import { expect, Page } from "@playwright/test";
import { Base } from "../../base";

export class SessionBookingPage extends Base {
  readonly CONSTANTS = {
    //case listing
    CASE_LISTING_REGION_WALES: "Wales",
    CASE_LISTING_REGION_MIDLANDS: "Midlands",
    CASE_LISTING_REGION_NORTH_EAST: "North East",
    CASE_LISTING_CLUSTER_WALES_CIVIL_FAMILY_TRIBUNALS:
      "Wales Civil, Family and Tribunals",
    CASE_LISTING_CLUSTER_MIDLANDS_LEICESTERSHIRE_RUTLAND_LINCOLNSHIRE_NORTH:
      "Leicestershire, Rutland, Lincs and Northants",
    CASE_LISTING_CLUSTER_CLEVELAND_DURHAM_TEES_VALLEY:
      "Cleveland, Durham and Northumbria Group",

    CASE_LISTING_LOCATION_LEICESTER_CC_7: "Leicester County Courtroom 07",
    CASE_LISTING_LOCATION_PONTYPRIDD_CRTRM_1: "Pontypridd Courtroom 01",
    CASE_LISTING_LOCALITY_DARLINGTON_COUNTY_COURT:
      "Darlington County Court and Family Court",
    CASE_LISTING_LOCALITY_PONTYPRIDD_COUNTY_COURT:
      "Pontypridd County Court and",
    CASE_LISTING_LOCALITY_LEICESTER_CC: "Leicester Combined Court",
    CASE_LISTING_LOCALITY_CAERNARFON_JC: "Caernarfon Justice Centre",
    CASE_LISTING_LOCALITY_ABERYSTWYTH_JC: "Aberystwyth Justice Centre",
    CASE_LISTING_LOCATION_LOCATION_CAERNARFON_CHMBRS_5:
      "Caernarfon Chambers 05",
    CASE_LISTING_LOCALITY_NEWPORT_SOUTH_WALES_CC_FC:
      "Newport (South Wales) County Court and Family Court",
    CASE_LISTING_LOCALITY_WREXHAM_COUNTY_FC: "Wrexham County and Family Court",
    CASE_LISTING_LOCATION_NEWPORT_SOUTH_WALES_CHMBRS_1:
      "Newport (South Wales) Chambers 01",
    CASE_LISTING_LOCATION_NEWPORT_SOUTH_WALES_COURTROOM_06:
      "Newport (South Wales) Courtroom 06",
    CASE_LISTING_LOCATION_WREXHAM_CRTRM_01: "Wrexham Courtroom 01",
    CASE_LISTING_LOCATION_DARLINGTON_CRTRM_1: "Darlington County Courtroom 01",
    CASE_LISTING_JURISDICTION_FAMILY_CODE_AB: "FAM",
    CASE_LISTING_JURISDICTION_CIVIL_CODE_CIV: "CIV",

    CASE_LISTING_LOCATION_ABERYSTWYTH_CRTRM_1: "Aberystwyth Courtroom 01",
    CASE_LISTING_LOCALITY_CARMARTHEN_CC_FC:
      "Carmarthen County Court and Family Court",
    CASE_LISTING_LOCATION_CARMARTHEN_CRTRM_01: "Carmarthen Courtroom 01",
    CASE_LISTING_LOCALITY_HAVERFORDWEST_CC_FC:
      "Haverfordwest County and Family Court",
    CASE_LISTING_LOCATION_HAVERFORDWEST_CRTRM_01: "Haverfordwest Courtroom 01",
    CASE_LISTING_LOCATION_HAVERFORDWEST_CRTRM_04: "Haverfordwest Courtroom 04",
    CASE_LISTING_SESSION_STATUS_TYPE_RELEASED: "5",
    CASE_LISTING_SESSION_STATUS_TYPE_APPROVED: "4",
    CASE_LISTING_SESSION_DURATION_1_00: "60",
    CASE_LISTING_COLUMN_ONE: "columnOne",
    CASE_LISTING_COLUMN_TWO: "columnTwo",
    CASE_LISTING_HEARING_TYPE_APPLICATION: "Application",
    CASE_LISTING_CANCEL_REASON_AMEND: "Amend",

    AUTO_JUDICIAL_OFFICE_HOLDER_01: "Benson, David (Mr David Benson)",
    AUTO_JUDICIAL_OFFICE_HOLDER_02: "Dunn, Matthew (Matthew Dunn)",
    AUTO_JUDICIAL_OFFICE_HOLDER_03: "Laverne, Sally (District Judge Laverne)",
    AUTO_JUDICIAL_OFFICE_HOLDER_AUTOMATION_JOH:
      "AutomationTest, JOH (Automation Test JOH)",

    AUTO_JUDICIAL_OFFICE_HOLDER_AUTOMATION_JOH_TWO:
      "AutomationTest, JOH-Two (AutomationTest-JOH-Two)",

    // JOH filtering user - district judge
    AUTO_JUDICIAL_OFFICE_HOLDER_USER_AUTO_ELENA_ROSSI:
      "ROSSI, AUTO_ELENA (AUTO_ELENA_ROSSI)",

    // JOH filtering user - employment judge
    AUTO_JUDICIAL_OFFICE_HOLDER_USER_AUTO_DMITRI_VOLKOV:
      "VOLKOV, AUTO_DMITRI (DMITRI_VOLKOV)",

    // JOH User- add hearing channel
    AUTO_JUDICIAL_OFFICE_HOLDER_USER_AUTO_SOPHIE_DUBOIS:
      "DUBOIS, AUTO_SOPHIE (AUTO_SOPHIE_DUBOIS)",

    //JOH User - case listing and reporting
    AUTO_JUDICIAL_OFFICE_HOLDER_USER_AUTO_AHMED_ALRASHID:
      "ALRASHID, AUTO_AHMED (AUTO_AHMED_ALRASHID)",

    //JOH User - daily cause reports
    AUTO_JUDICIAL_OFFICE_HOLDER_USER_AUTO_YUKI_TANAKA:
      "TANAKA, AUTO_YUKI (AUTO_YUKI_TANAKA)",

    // JOH User - HPI API Amendment
    AUTO_JUDICIAL_OFFICE_HOLDER_USER_AUTO_CHRISTOPHER_BENNETT:
      "BENNETT, AUTO_CHRISTOPHER (AUTO_CHRISTOPHER_BENNETT)",

    //session details
    SESSION_DETAILS_CANCELLATION_CODE_CANCEL: "CNCL",
    //session hearing channels
    SESSION_HEARING_CHANNEL_IN_PERSON: "In Person (child)",
    SESSION_HEARING_CHANNEL_TELEPHONE: "Telephone - Other",

    CASE_LISTING_VALIDATION_POPUP_OVERRIDE_REASON: "Generic Decision 3",
  };
  readonly container = this.page.locator("#pageContent");
  readonly heading = this.page.getByText("Session Booking", { exact: true });
  readonly listingDuration = this.page.locator("#defListingDuration");
  readonly durationDropdownButton = this.page.locator("#defListingDuration");
  readonly sessionJohDropdown = this.page.locator(
    'div.bootstrap-select > button[data-id="membersList"]',
  );

  readonly sessionStatusDropdown = this.page.getByLabel(
    "Session Status: This field is",
  );
  readonly sessionHearingChannel = this.page.getByRole("button", {
    name: "Hearing Channel:",
  });
  readonly sessionHearingChannelTel = this.page
    .locator("a")
    .filter({ hasText: "Telephone - Other" });
  readonly sessionHearingChannelVid = this.page
    .locator("a")
    .filter({ hasText: "Video - CVP" });
  readonly saveButton = this.page.locator("#svb");
  readonly allIcons = this.page.locator(
    ".booking-icon-group > span.booking-icon",
  );
  readonly phoneIcons = this.page.locator(
    ".booking-icon-group > span.booking-icon > i.glyphicon-earphone",
  );

  readonly interpreterLanguageIcon = this.page.locator(
    ".booking-icon-group > span.booking-icon > i.glyphicon-globe",
  );
  readonly videoIcons = this.page.locator(
    ".booking-icon-group > span.booking-icon > i.glyphicon-facetime-video",
  );
  readonly inPersonIcons = this.page.locator(
    ".booking-icon-group > span.booking-icon > i.glyphicon-user",
  );

  readonly listingSaveButton = this.page
    .locator('iframe[name="addAssociation"]')
    .contentFrame()
    .getByRole("button", { name: "Save", exact: true });
  readonly deleteButton = this.page.locator("#dvb");
  readonly popupFrame = this.page.frameLocator(
    "#container iframe[name='addAssociation']",
  );

  readonly popup = {
    form: this.popupFrame.locator("#listingPopupForm"),
    saveButton: this.popupFrame.locator("#saveListingBtn"),
    cancelButton: this.popupFrame.locator("#cancelListingBtn"),
    hearingType: this.popupFrame.locator("#hearingType"),
  };
  readonly cancelListingButton = this.page
    .locator("#handleListingImgId")
    .last();
  readonly cancelPopup = {
    popup: this.page.locator("#vbCancelReasonsLov"),
    cancelDropdown: this.page.locator("#cancellationCode"),
  };
  readonly confirmPopup = {
    confirmButton: this.page.locator(".modal-content #ok-btn"),
  };

  //advanced filters
  readonly advancedFiltersButton = this.page.getByRole("button", {
    name: "Advanced Filters",
  });
  readonly advancedFiltersHeader = this.page.locator(
    "header#advancedFilter___BV_modal_header_ h2.header-title",
    {
      hasText: "HS Advanced Filters",
    },
  );
  readonly clearAdvanceFilterButton = this.page
    .getByRole("dialog", { name: "Advanced Filter" })
    .getByLabel("Clear filter criteria");

  readonly regionDropdown = this.page.getByText("Region", { exact: true });
  readonly clusterDropDown = this.page.getByText("Cluster", { exact: true });
  readonly localityDropDown = this.page
    .getByLabel("Advanced Filter", { exact: true })
    .getByText("Locality");
  readonly locationDropDown = this.page
    .getByLabel("Location filter list with 0")
    .getByText("Location");
  readonly locationFilterToggleButton = this.page
    .getByRole("group", { name: /Location filter list/i })
    .locator('span[role="button"][title="Toggle"].multiselect__custom-select');
  readonly applyButton = this.page
    .getByRole("dialog", { name: "Advanced Filter" })
    .getByLabel("Apply filter criteria");

  readonly sessionSummaryHearingChannel = this.page
    .locator("#bookingList tbody tr td")
    .nth(3);
  readonly bookingRow = this.page.locator("#bookingList tbody tr");
  readonly partiesColumn = this.bookingRow.locator("td").nth(4);
  readonly sessionSummaryAttendees = this.partiesColumn.locator("div");

  readonly scheduleButton = this.page.locator(
    "div.droparea span.sessionHeader",
    { hasText: this.CONSTANTS.CASE_LISTING_LOCATION_LEICESTER_CC_7 },
  );

  readonly jurisdictionDropdown = this.page.locator("select#jsCode");
  readonly sessionTypeDropdown = this.page.locator("select#sessionType");
  readonly addBreakButton = this.page.locator("#breakButtonId");

  readonly internalCommentsTextBox = this.page.locator(
    "#venueBooking\\.venueBookingDesc",
  );
  readonly externalCommentsTextBox = this.page.locator(
    "#venueBooking\\.externalComments",
  );

  readonly hearingSessionLocationComment = this.page.locator(
    "textarea#listing\\.locationComment",
  );
  readonly hearingSessionInternalCaseComment = this.page.locator(
    'textarea[name="listing.comments"]',
  );

  constructor(page: Page) {
    super(page);
  }

  async expandRoomButton() {
    const roomsButton = this.page.locator('button[title="Rooms"]');
    const icon = roomsButton.locator("i");
    const iconClass = await icon.getAttribute("class");
    if (!iconClass?.includes("down")) await roomsButton.click();
  }

  async bookSession(
    duration: string,
    sessionStatus: string,
    johName?: string,
    jurisdictionCode?: string,
    sessionType?: string,
    internalComments?: string,
    externalComments?: string,
    locationComment?: string,
    listingComment?: string,
  ) {
    await this.waitForLoad();
    await expect(this.heading).toBeVisible();
    await this.durationDropdownButton.click();
    await this.selectListingDuration(duration);
    await this.sessionStatusDropdown.selectOption(sessionStatus);
    await this.sessionHearingChannel.click();
    await this.sessionHearingChannelTel.click();
    await this.sessionHearingChannelVid.click();
    //conditional
    if (jurisdictionCode) {
      await this.jurisdictionDropdown.click();
      await this.jurisdictionDropdown.selectOption({ value: jurisdictionCode });
    }

    if (sessionType) {
      await this.sessionTypeDropdown.click();
      await this.sessionTypeDropdown.selectOption({ value: sessionType });
    }

    //add internal comments
    if (internalComments) {
      await this.internalCommentsTextBox.fill(internalComments);
    }

    //add external comments
    if (externalComments) {
      await this.externalCommentsTextBox.fill(externalComments);
    }

    //conditional
    if (johName) {
      await this.sessionJohDropdown.waitFor({ state: "attached" });
      await this.page.waitForTimeout(1000);

      await expect
        .poll(
          async () => {
            await this.sessionJohDropdown.click();
            await this.page.waitForTimeout(500);

            const johOption = this.page
              .locator("a")
              .filter({ hasText: johName });
            await johOption.waitFor({ state: "visible", timeout: 5000 });
            await johOption.click();
            return true;
          },
          {
            intervals: [1500],
            timeout: 20_000,
          },
        )
        .toBeTruthy();
    }

    let validationPopup;
    try {
      const pagePromise = this.page.waitForEvent("popup", { timeout: 4000 });
      await this.page.getByRole("button", { name: "Save" }).click();
      validationPopup = await pagePromise;
      await validationPopup.waitForLoadState("domcontentloaded");
      // interacting with validation popup
      await validationPopup
        .getByRole("combobox", { name: "Reason to override rule/s *" })
        .selectOption({
          label: this.CONSTANTS.CASE_LISTING_VALIDATION_POPUP_OVERRIDE_REASON,
        });
      await validationPopup
        .getByRole("button", { name: "SAVE & CONTINUE LISTING" })
        .click();
      await this.checkingListingIframe(locationComment, listingComment);
    } catch {
      await this.checkingListingIframe(locationComment, listingComment);
    }
  }

  async cancelSession(cancelReason: string) {
    await this.waitForLoad();
    await this.popup.cancelButton.click();
    await this.cancelListingButton.click();
    await expect(this.cancelPopup.popup).toBeVisible();
    await this.cancelPopup.cancelDropdown.selectOption(cancelReason);
    await expect(this.confirmPopup.confirmButton).toBeVisible();
    await this.confirmPopup.confirmButton.click();
    await this.deleteButton.click();
  }

  async selectListingDuration(duration: string) {
    // This dropdown can be flaky, so extra wait steps
    // TODO: Replace implicit wait
    await this.page.waitForTimeout(3_000);
    await this.listingDuration.selectOption(duration);
  }

  async waitForFrame() {
    await expect
      .poll(
        async () => {
          return await this.popup.form.isVisible();
        },
        {
          intervals: [2_000],
          timeout: 60_000,
        },
      )
      .toBeTruthy();
  }

  async waitForLoad() {
    await expect
      .poll(
        async () => {
          return await this.listingDuration.isVisible();
        },
        {
          intervals: [2_000],
          timeout: 60_000,
        },
      )
      .toBeTruthy();
  }

  async checkingListingIframe(
    locationComment?: string,
    listingComment?: string,
  ) {
    const listingIframe = this.page.locator(
      '#container iframe[name="addAssociation"]',
    );

    // Wait for the iframe to be visible
    await expect
      .poll(async () => await listingIframe.first().isVisible(), {
        intervals: [1_000],
        timeout: 20_000,
      })
      .toBeTruthy();

    const contentFrame = await listingIframe.contentFrame();

    if (locationComment) {
      await contentFrame
        .locator("textarea#listing\\.locationComment")
        .fill(locationComment);
    }

    if (listingComment) {
      await contentFrame
        .locator('textarea[name="listing.comments"]')
        .fill(listingComment);
    }

    await expect(contentFrame.getByLabel("Hearing Type")).toBeVisible();
    const hearingTypeBtn = contentFrame.getByRole("button", {
      name: "Please Choose...",
    });

    if (await hearingTypeBtn.isVisible()) {
      await hearingTypeBtn.click();
      await contentFrame
        .getByRole("list")
        .getByRole("option", { name: "Allocation Hearing", exact: true })
        .click();
    }

    await contentFrame
      .getByRole("button", { name: "Save", exact: true })
      .click();
    await this.page.waitForTimeout(10_000);
  }

  async updateAdvancedFilterConfig(
    region?: string,
    cluster?: string,
    locality?: string,
    location?: string,
  ) {
    await this.advancedFiltersButton.click();
    await expect(this.advancedFiltersHeader).toBeVisible();
    //ensure the advanced filter is cleared
    await this.clearAdvanceFilterButton.click();

    //region dropdown and region selection
    if (region) {
      await this.regionDropdown.click();
      await this.page
        .getByRole("option", { name: region })
        .locator("span")
        .nth(2)
        .click();
    }

    //cluster dropdown and cluster selection
    if (cluster) {
      await this.clusterDropDown.click();
      await this.page
        .getByRole("option", { name: cluster })
        .locator("span")
        .nth(2)
        .click();
    }

    //locality dropdown and locality selection
    if (locality) {
      await this.localityDropDown.click();
      await this.page
        .getByRole("option", { name: locality })
        .locator("span")
        .nth(2)
        .click();
    }

    //location dropdown and location selection
    if (location) {
      await this.locationDropDown.click();
      await this.page
        .getByRole("option", { name: location })
        .locator("span")
        .nth(2)
        .click();
      await this.locationFilterToggleButton.click();
    }

    //apply filter
    await this.applyButton.click();
  }

  readonly breaksTable = this.page.locator("#breaksTableId");

  async openBreakPopup(): Promise<Page> {
    const popupPromise = this.page.waitForEvent("popup");
    await this.addBreakButton.click();
    const breakPopup = await popupPromise;
    await breakPopup.waitForLoadState("domcontentloaded");
    return breakPopup;
  }

  async selectBreakStartTime(breakPopupPage: Page, time: string) {
    const toggle = breakPopupPage
      .getByRole("combobox", { name: "Booking break start time list" })
      .locator(".multiselect__select");
    await toggle.click();
    await breakPopupPage
      .locator("#start-time_listbox")
      .getByRole("option", { name: time, exact: true })
      .click();
  }

  async selectBreakEndTime(breakPopupPage: Page, time: string) {
    const toggle = breakPopupPage
      .getByRole("combobox", { name: "Booking break end time list" })
      .locator(".multiselect__select");
    await toggle.click();
    await breakPopupPage
      .locator("#end-time_listbox")
      .getByRole("option", { name: time, exact: true })
      .click();
  }

  async clickBookSelected(breakPopupPage: Page) {
    const closePromise = breakPopupPage.waitForEvent("close");
    await breakPopupPage
      .getByRole("button", {
        name: "Create booking break with selected start time and end time",
      })
      .click();
    await closePromise;
  }

  async assertBreakRowVisible(startTime: string, endTime: string) {
    await expect(
      this.breaksTable
        .locator("tbody tr")
        .filter({ has: this.page.getByText(startTime, { exact: true }) })
        .filter({ has: this.page.getByText(endTime, { exact: true }) }),
    ).toBeVisible();
  }
}
