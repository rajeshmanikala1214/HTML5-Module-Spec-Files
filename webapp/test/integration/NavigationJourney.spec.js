/*global QUnit*/
sap.ui.define([
    "sap/ui/test/opaQunit",
    "ns/html5module/test/integration/pages/View1",
    "ns/html5module/test/integration/arrangements/Startup"
], function(opaTest) {
    "use strict";

    QUnit.module("webapp/test/integration/NavigationJourney.spec.js");

    opaTest("Should see the initial page of the app", function(Given, When, Then) {
        Given.iStartMyApp();
        Then.onTheAppPage.iShouldSeeTheApp();
        Then.iTeardownMyApp();
    });
});