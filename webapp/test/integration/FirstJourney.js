sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheHeaderList.iSeeThisPage();
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("Off Invoice Scheme");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("Target Type");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("Customer");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("Employee");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("ValidFrom");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("ValidTo");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("TargetAmount");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("Changed By");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("Created On");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("Changed On");
            Then.onTheHeaderList.onFilterBar().iCheckFilterField("Changed On");
            Then.onTheHeaderList.onTable().iCheckColumns(11, {"Scheme":{"header":"Off Invoice Scheme"},"TargetType":{"header":"Target Type"},"Customer":{"header":"Customer"},"Employee":{"header":"Employee"},"ValidFrom":{"header":"ValidFrom"},"ValidTo":{"header":"ValidTo"},"TargetAmount":{"header":"TargetAmount"},"ChangedBy":{"header":"Changed By"},"CreatedOn":{"header":"Created On"},"LastChangedOn":{"header":"Changed On"},"LocalLastChangedOn":{"header":"Changed On"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheHeaderList.onFilterBar().iExecuteSearch();
            
            Then.onTheHeaderList.onTable().iCheckRows();

            When.onTheHeaderList.onTable().iPressRow(0);
            Then.onTheHeaderObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});