sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zdg/sd/ois/test/integration/pages/HeaderList",
	"zdg/sd/ois/test/integration/pages/HeaderObjectPage"
], function (JourneyRunner, HeaderList, HeaderObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zdg/sd/ois') + '/test/flp.html#app-preview',
        pages: {
			onTheHeaderList: HeaderList,
			onTheHeaderObjectPage: HeaderObjectPage
        },
        async: true
    });

    return runner;
});

