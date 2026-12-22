loadApproveRequestComponent = function () {
  if (MainApplication.cachedState.mode) {
    whenApproveRequestDependeciesLoaded();
  } else {
    setTimeout(function () {
      MainApplication.cachedState.pageStateCall = loadApproveRequestComponent;
    }, 1000);
  }
};

var AppRequest;
var customWorkflowEngine;

MainApplication.ApproveRequestComponent =
  MainApplication.ApproveRequestComponent || {};

MainApplication.ApproveRequestComponent.ApplicationDetails = function () {
  this.url = window.location.href;
  this.itemId = null;
  this.mode = null;
  this.requestDetails = {};
  this.transactionHistory = [];
  this.defaultStage = "AA0";
  this.comment = "";
  this.actionTaken = "";
};

function whenApproveRequestDependeciesLoaded() {
  $spcontext.assignAttributes();
  globalDefinitions.callLoader();
  globalDefinitions.extendStages();

  AppRequest = new MainApplication.ApproveRequestComponent.ApplicationDetails();
  AppRequest.itemId =
    $spcontext.getParameterByName("itemid", window.location.href) ||
    $spcontext.getParameterByName("itemId", window.location.href);

  customWorkflowEngine = new WorkflowManagerEngine(CurrentUserProperties);
  globalDefinitions.SetWorkflowRouting(customWorkflowEngine);

  $spcontext.validationProperties.text.extend["ApproverComment"] = function (field) {
		var passed = false;
		if ((field.trim() !== "" && (AppRequest.actionTaken === globalDefinitions.stageDefinitions.decline || AppRequest.actionTaken === globalDefinitions.stageDefinitions.correction || AppRequest.actionTaken === "Revise")) || AppRequest.actionTaken === globalDefinitions.stageDefinitions.approve)
			passed = true;
		return passed;
	};

	$spcontext.applyValidationEvents();
  if (AppRequest.itemId !== null && AppRequest.itemId !== "") {
    MainApplication.ApproveRequestComponent.recoverListData();
  } else {
    MainApplication.notyf.error("Invalid Request...");
    $spcontext.redirect("#/", false);
    globalDefinitions.closeLoader();
  }
}

MainApplication.ApproveRequestComponent.recoverListData = function () {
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
    "DOI",
    "TOI",
    "Location",
    "OverallComments",
    "WeekNumber",
    "Month",
    "Year",
    "ReturnForCorrection",
    "Transaction_History",
    "InitiatorEmailAddress",
    "InitiatorName",
    "Current_Approver",
    "Current_Approver_Code",
    "Approval_Status",
    "WorkflowRequestID",
    "PendingUserLogin",
    "PendingUserEmail",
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
    "UnfitFoodLabeled",
    "WasteStoredCorrectly",
    "FoodWasteStoredOutsideCorrectly",
    "RefuseAreaClean",
    "ApproverComment",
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

      AppRequest.requestDetails = listProperties;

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
      $spcontext.htmlBind(listProperties);
      MainApplication.ApproveRequestComponent.renderChecklist(listProperties);

      globalDefinitions.closeLoader();
    },
  );
};

MainApplication.ApproveRequestComponent.renderChecklist = function (
  listProperties,
) {
  var container = document.getElementById("approve-checklist");
  if (!container) return;

  var fields = [
    ["StaffMedicallyFit", "Are staff medically fit for work?"],
    [
      "StaffWearingProtectiveClothing",
      "Are staff wearing clean, suitable and protective clothing?",
    ],
    ["WashingHandBasinsClean", "Are washing hand basins clean?"],
    ["StaffToiletsClean", "Are staff toilets & changing facilities clean?"],
    ["KitchenUtensilsClean", "Is kitchen utensil kept in a clean condition?"],
    ["FoodContactSurfacesClean", "Are food & hand contact surfaces clean?"],
    [
      "ReadyToEatFoodSeparated",
      "Are ready-to-eat foods stored separately from raw food?",
    ],
    ["FoodCovered", "Are foods in fridges/freezers covered?"],
    ["FoodStoreClean", "Are food stores clean & tidy?"],
    ["DryFoodProperlyStored", "Are dried food stuff stored properly?"],
    [
      "SeparateCuttingBoards",
      "Are cutting boards separate for raw meat and other items?",
    ],
    ["BeefPoultryFullyCooked", "Is beef/poultry fully cooked?"],
    ["PremisesPestFree", "Are premises pest proof & free from pests?"],
    ["DoorsWindowsHaveNets", "Are external doors/windows fitted with nets?"],
    ["FoodProtectedFromPests", "Is food protected from pests?"],
    ["UnfitFoodLabeled", "Is unfit food clearly labeled & stored separately?"],
    ["WasteStoredCorrectly", "Is waste stored correctly?"],
    ["FoodWasteStoredOutsideCorrectly", "Is food waste stored outside correctly?"],
    ["RefuseAreaClean", "Is the refuse area kept clean?"],
  ];

  var html = "<tbody>";
  fields.forEach(function (pair, index) {
    var key = pair[0];
    var label = pair[1];
    var val = listProperties[key] || "N/A";
    var cls = String(val).toLowerCase() === "yes" ? "good" : "bad";
    html +=
      "<tr><td>" +
      (index + 1) +
      "</td><td style='text-align:left'>" +
      label +
      "</td><td><span class='inspection-status " +
      cls +
      "'>" +
      val +
      "</span></td></tr>";
  });
  html += "</tbody>";
  container.innerHTML =
    "<thead><tr><th>S/N</th><th>Inspection Item</th><th>Status</th></tr></thead>" +
    html;
};

MainApplication.ApproveRequestComponent.confirmAction = function (actionTaken) {
  AppRequest.actionTaken = actionTaken;
  MainApplication.confirmAction = function () {
    MainApplication.ApproveRequestComponent.saveDataToList(
      AppRequest.actionTaken,
    );
  };
  $("#confirmModal").modal("show");
};

MainApplication.ApproveRequestComponent.saveDataToList = function (actionTaken) {
  globalDefinitions.onActionClicked();
  var tempData = $spcontext.bind({});

  if ($spcontext.checkPassedValidation()) {
    var formData = {};
    AppRequest.comment = $("#approvercomment").val();
    formData.ApproverComment = AppRequest.comment;

    var historyActionMessage = "";
    if (actionTaken === "Approved") {
      historyActionMessage = "Line Manager approved";
    } else if (actionTaken === "Declined") {
      historyActionMessage = "Line Manager declined";
    }

    var historyProp = {
      stage: AppRequest.requestDetails.Current_Approver,
      comment: AppRequest.comment,
      action: historyActionMessage,
    };

    formData = customWorkflowEngine
      .routeEngine(customWorkflowEngine)
      .requestHistoryHandler(
        formData,
        AppRequest.requestDetails.Transaction_History,
        historyProp,
      );

    if (actionTaken === "Approved") {
      formData = customWorkflowEngine
        .routeEngine(customWorkflowEngine)
        .runRouting(
          formData,
          AppRequest.requestDetails.Current_Approver_Code,
          actionTaken,
        );
    } else {
      formData.Current_Approver = "Author";
      formData.Current_Approver_Code = AppRequest.defaultStage;
      formData.PendingUserLogin =
        AppRequest.requestDetails.InitiatorEmailAddress;
      formData.PendingUserEmail =
        AppRequest.requestDetails.InitiatorEmailAddress;
      formData.Approval_Status = "Pending";
      formData.ReturnForCorrection = "Yes";
    }

    globalDefinitions.onActionCompleted();
    MainApplication.ApproveRequestComponent.proceedToList(formData);
  } else {
    globalDefinitions.HandlerError("", true);
    globalDefinitions.onActionFailed();
  }
};

MainApplication.ApproveRequestComponent.proceedToList = function (formData) {
  globalDefinitions.callLoader();
  formData.ID = AppRequest.requestDetails.ID;

  fhicContext.updateItems(
    [formData],
    globalDefinitions.stageDefinitions.listname,
    function () {
      globalDefinitions.closeLoader();
      globalDefinitions.HandlerSuccess(
        "You have successfully taken action on this request",
      );
      globalDefinitions.AuditLogManager_SaveLog({
        Action:
          "took action on Food Inspection " +
          AppRequest.requestDetails.WorkflowRequestID,
      });
      $spcontext.redirect("#/", false);
    },
  );
};
