loadViewRequestComponent = function () {
  if (MainApplication.cachedState.mode) {
    whenViewRequestDependeciesLoaded();
  } else {
    MainApplication.cachedState.pageStateCall = loadViewRequestComponent;
  }
};

var AppRequest;
var customWorkflowEngine;

MainApplication.ViewRequestComponent.ApplicationDetails = function () {
  this.url = window.location.href;
  this.itemId = null;
  this.requestDetails = {};
  this.Attachments = [];
  this.FileUrls = {};
  this.FolderUrl = "";
  this.AttachmentLoader = {};
  this.messageTemplate = {};
  this.feedback = false;
  this.approverComments = "";
  this.transactionHistory = [];
  this.defaultStage = "AA0";
  this.returned = false;
  this.messageType = "standard";
  this.documentsToUpdate = {};
};

whenViewRequestDependeciesLoaded = function () {
  globalDefinitions.callLoader();
  globalDefinitions.extendStages();
  $spcontext.assignAttributes();

  $spcontext.filesDictionary = {};

  AppRequest = new MainApplication.ViewRequestComponent.ApplicationDetails();
  // globalDefinitions.extendStages();
  // customWorkflowEngine = new WorkflowManagerEngine(CurrentUserProperties);
  // globalDefinitions.SetWorkflowRouting(customWorkflowEngine);
  AppRequest.itemId = $spcontext.getParameterByName(
    "itemid",
    window.location.href,
  );

  $spcontext.filesDictionary = {};

  $spcontext.appliedEvents.attachments = [];
  $spcontext.applyAttachmentEvent(
    {
      o365: true,
      appendFiles: true,
      cancelClear: false,
    },
    function (elementName, listOfFiles, fileId) {
      $("div[speed-file-bind='" + elementName + "']").empty();

      if (listOfFiles.files.length !== 0) {
        for (var y = 0; y < listOfFiles.files.length; y++) {
          if (typeof listOfFiles.files[y] === "string") {
            var splitedLinks = listOfFiles.files[y].split("/");
            var pos = splitedLinks.length - 1;
            displayName = splitedLinks[pos];
            var attachmentBlock =
              "<p id='" +
              elementName +
              "display" +
              y +
              "' style='color : #002c4d'><a href='" +
              listOfFiles.files[y] +
              "'>" +
              displayName +
              "<span><a style='color: red; cursor: pointer; padding-left: 5px' class='attachment-inline-delete' onclick='MainApplication.WorkflowsComponent.BPMS.Onboarding.ApproveRequest.deleteRowAttachment(\"" +
              elementName +
              '", ' +
              y +
              ',"' +
              fileId +
              "\")'>x</a></span></a></p>";
            $("div[speed-file-bind='" + elementName + "']").append(
              attachmentBlock,
            );
          } else {
            var attachmentBlock =
              "<p id='" +
              elementName +
              "display" +
              y +
              "' style='color : #002c4d'>" +
              listOfFiles.files[y].dataName +
              "<span><a class='attachment-inline-delete' style='color: red; cursor: pointer; padding-left: 5px' onclick='MainApplication.WorkflowsComponent.BPMS.ProcessInitiation.NewRequest.deleteRowAttachment(\"" +
              elementName +
              '", ' +
              y +
              ',"' +
              fileId +
              "\")'>x</a></span></p>";
            $("div[speed-file-bind='" + elementName + "']").append(
              attachmentBlock,
            );
          }
        }
      }
    },
    function (errors) {
      globalDefinitions.HandlerError(errors.msg, false);
    },
  );

  $spcontext.applyValidationEvents();
  console.log("View Request Dependencies Loaded");
  MainApplication.ViewRequestComponent.recoverListData();
  setTimeout(function () {
    globalDefinitions.closeLoader();
  }, 2000);
};

MainApplication.ViewRequestComponent.recoverListData = function () {
  if (AppRequest.itemId !== null && AppRequest.itemId !== "") {
    var query = fhicContext.camlBuilder([
      {
        rowlimit: 1,
      },

      {
        operator: "Eq",
        field: "WorkflowRequestID",
        type: "Text",
        val: AppRequest.itemId,
      },
    ]);

    var extraProperties = [
      "ID",
      "Title",
      "WorkflowRequestID",
      "Current_Approver",
      "Current_Approver_Code",
      "Approval_Status",
      "Created",
      "InitiatorEmailAddress",
      "InitiatorLogin",
      "Transaction_History",
      "ReturnForCorrection",
      "Modified",
      "PendingUserEmail",
      "PendingUserLogin",
      "Attachment_Folder",
      "AttachmentURL",
      "Author",
      "StaffMedicallyFit",
      "DOI",
      "TOI",
      "Location",
      "WeekNumber",
      "OverallComments",
      "StaffWearingProtectiveClothing",
      "WashingHandBasinsClean",
      "StaffToiletsClean",
      "KitchenUtensilsClean",
      "FoodContactSurfacesClean",
      "ReadyToEatFoodSeparated",
      "FoodCovered",
      "FoodStoreClean",
      "DryFoodProperlyStored",
      "SeparateCuttingBoards",
      "BeefPoultryFullyCooked",
      "PremisesPestFree",
      "DoorsWindowsHaveNets",
      "FoodProtectedFromPests",
      "WasteStoredCorrectly",
      "FoodWasteStoredOutsideCorrectly",
      "RefuseAreaClean",
      "UnfitFoodLabeled",
    ];

    fhicContext.getListToControl(
      globalDefinitions.stageDefinitions.listname,
      query,
      extraProperties,
      function (listProperties) {
        if ($.isEmptyObject(listProperties)) {
          MainApplication.notyf.error("Request does not exist...");
          $spcontext.redirect("#/", false);
          globalDefinitions.closeLoader();
        } else {
          // customWorkflowEngine.routeEngine(customWorkflowEngine).updateRoutesinFlow(listProperties, function (resolved) {
          //     customWorkflowEngine.routeEngine(customWorkflowEngine).
          //     PageSecurity(customWorkflowEngine.stages.securityModeView, listProperties.Current_Approver, listProperties.Approval_Status, function (error) {

          // if (MainApplication.configuredTaskMembers[listProperties.Current_Approver].belongs) {
          if (typeof error === "undefined") {
            listProperties.DOI = $spcontext.stringnifyDate({
              value: listProperties.DOI,
              includeTime: false,
              format: "dd/mm/yy",
            });

            MainApplication.ViewRequestComponent.populateToggleFields(
              listProperties,
            );
            AppRequest.requestDetails = listProperties;

            $spcontext.htmlBind(listProperties);
            globalDefinitions.closeLoader();
          } else {
            globalDefinitions.HandlerError(
              "You are not allowed to access this request",
            );
            globalDefinitions.AuditLogManager_SaveLog({
              Action: `Unauthorized action on Request for document change ${listProperties.WorkflowRequestID}`,
              Message: "User is not allowed to act on this request",
            });
            setTimeout(function () {
              globalDefinitions.closeLoader();
            }, 1000);
            $spcontext.redirect("#/", false);
          }
          // }); //commented here

          // }); //commented here
        }
      },
    );
  } else {
    globalDefinitions.closeLoader();
    MainApplication.notyf.error("Invalid Request...");
    $spcontext.redirect("#/", false);
  }
};

MainApplication.ViewRequestComponent.populateToggleFields = function (data) {
  document
    .querySelectorAll('input[type="checkbox"][data-bind]')
    .forEach((toggle) => {
      const fieldName = toggle.dataset.bind;

      if (!(fieldName in data)) {
        toggle.checked = false;
        return;
      }

      toggle.checked =
        String(data[fieldName] || "")
          .trim()
          .toLowerCase() === "yes";
      toggle.disabled = true;
    });
};
