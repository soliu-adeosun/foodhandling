loadViewRequestComponent = function () {
  if (MainApplication.cachedState.mode) {
    whenViewRequestDependeciesLoaded();
  } else {
    MainApplication.cachedState.pageStateCall = loadViewRequestComponent;
  }
};

var AppRequest;
var customWorkflowEngine;

MainApplication.ViewRequestComponent =
  MainApplication.ViewRequestComponent || {};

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
  AppRequest.itemId =
    $spcontext.getParameterByName("itemid", window.location.href) ||
    $spcontext.getParameterByName("itemId", window.location.href);

  $spcontext.applyValidationEvents();
  MainApplication.ViewRequestComponent.recoverListData();
};

MainApplication.ViewRequestComponent.recoverListData = function () {
  if (AppRequest.itemId === null || AppRequest.itemId === "") {
    globalDefinitions.closeLoader();
    MainApplication.notyf.error("Invalid Request...");
    $spcontext.redirect("#/", false);
    return;
  }

  var query = fhicContext.camlBuilder([
    { rowlimit: 1 },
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
    "RequestCreated",
    "InitiatorEmailAddress",
    "InitiatorName",
    "InitiatorLogin",
    "Transaction_History",
    "ReturnForCorrection",
    "Modified",
    "PendingUserEmail",
    "PendingUserLogin",
    "ApproverComment",
    "DOI",
    "TOI",
    "Location",
    "WeekNumber",
    "Month",
    "Year",
    "OverallComments",
    "StaffMedicallyFit",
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
        return;
      }

      if (listProperties.DOI) {
        listProperties.DOI = $spcontext.stringnifyDate({
          value: listProperties.DOI,
          includeTime: false,
          format: "dd/mm/yy",
        });
      }

      listProperties.Transaction_History =
        $spcontext.JSONToObject(
        listProperties.Transaction_History,
      );

      if (listProperties.Transaction_History.length !== 0) {
              $("#transaction-history").show();
              globalDefinitions.displayHistory(listProperties.Transaction_History);
            }
      AppRequest.requestDetails = listProperties;


      $spcontext.htmlBind(listProperties);
      MainApplication.ViewRequestComponent.populateToggleFields(listProperties);

      globalDefinitions.closeLoader();
    },
  );
};

MainApplication.ViewRequestComponent.populateToggleFields = function (data) {
  document
    .querySelectorAll('input[type="checkbox"][data-bind]')
    .forEach(function (toggle) {
      var fieldName = toggle.getAttribute("data-bind");
      if (!fieldName || !(fieldName in data)) {
        toggle.checked = false;
        toggle.disabled = true;
        return;
      }

      toggle.checked =
        String(data[fieldName] || "")
          .trim()
          .toLowerCase() === "yes";
      toggle.disabled = true;
    });
};
