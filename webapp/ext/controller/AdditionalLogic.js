sap.ui.define([
    "sap/m/Dialog",
    "sap/ui/unified/FileUploader",
    "sap/m/Button",
    "sap/m/VBox",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function(Dialog, FileUploader, Button, VBox, MessageBox,MessageToast) {
    'use strict';

     function onFileSelected(oEvent, controller) {

        var file = oEvent.getParameter("files")[0];
        var reader = new FileReader();

        reader.onload = function (e) {

            var base64 = e.target.result.split(",")[1];

            controller._fileContent = base64;
            controller._fileName = file.name;
        };

        reader.readAsDataURL(file);
    }


    async function uploadFile(controller) {

        const oModel = controller.getModel();

        debugger;

        controller._oDialog.setBusy(true);

        const oOperation = oModel.bindContext(
            "/Header/com.sap.gateway.srvd.zdg_ui_sd_ois_tar_o4.v0001.UploadExcel(...)"
        );

        oOperation.setParameter("file_name", controller._fileName);
        oOperation.setParameter("mime_type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        oOperation.setParameter("file_data", controller._fileContent);

        oOperation.setParameter("ResultIsActiveEntity", true);

        try {

            await oOperation.execute();

            MessageToast.show("Upload successful");

        } catch (error) {

             let sMessage = "Upload failed";

            if (error?.error?.message) {
                sMessage = error.error.message;
            } else if (error?.message) {
                sMessage = error.message;
            }
            
            MessageBox.error(sMessage);
        } finally {
            controller._oDialog.setBusy(false);
            controller._oDialog.close();
        }
    }

    return {
        /**
         * Generated event handler.
         *
         * @param oContext the context of the page on which the event was fired. `undefined` for list report page.
         * @param aSelectedContexts the selected contexts of the table rows.
         */
        handleExcelUpload: function(oContext, aSelectedContexts) {
            
            const controller = this;

            var oFileNameText = new sap.m.Text({
                text: "No file selected"
            });

            var oDeleteButton = new sap.m.Button({
                icon: "sap-icon://delete",
                type: "Transparent",
                visible: false,
                press: function () {
                    controller._fileContent = null;
                    controller._fileName = null;

                    oFileNameText.setText("No file selected");
                    oDeleteButton.setVisible(false);
                    oUploader.setEnabled(true);
                }
            });

            var oUploader = new sap.ui.unified.FileUploader({
                fileType: ["xlsx"],
                buttonOnly: true,
                buttonText: "Choose Excel",
                change: function (oEvent) {

                    onFileSelected(oEvent, controller);

                    oFileNameText.setText(controller._fileName);

                    oUploader.setEnabled(false);
                    oDeleteButton.setVisible(false);
                }
            });

            var oDownloadButton = new sap.m.Button({
                text: "Download Sample File",
                icon: "sap-icon://download",
                visible: false,
                press: function () {

                    var sUrl = sap.ui.require.toUrl(
                        "zdg/sd/ois/sampleFile/Sample Upload File.xlsx"
                    );

                    window.open(sUrl);
                }
            });

            var oDialog = new sap.m.Dialog({
                title: "Upload Excel",
                contentWidth: "420px",

                content: new sap.m.VBox({
                    items: [
                        oUploader,

                        new sap.m.HBox({
                            items: [
                                oFileNameText,
                                oDeleteButton
                            ],
                            justifyContent: "SpaceBetween"
                        }),

                        oDownloadButton
                    ]
                }),

                beginButton: new sap.m.Button({
                    text: "Upload",
                    type: "Emphasized",
                    press: function () {
                        uploadFile(controller);
                    }
                }),

                endButton: new sap.m.Button({
                    text: "Close",
                    press: function () {
                        oDialog.close();
                    }
                })
            });

            controller._oDialog=oDialog;

            oDialog.open();
        }
    }
});
