loadNewRequestComponent = function () {
  if (MainApplication.cachedState.mode) {
    whenNewRequestDependeciesLoaded();
  } else {
    setTimeout(function () {
      MainApplication.cachedState.pageStateCall = loadNewRequestComponent;
    }, 1000);
  }
};

var AppRequest;
var customWorkflowEngine;

MainApplication.NewRequestComponent.ApplicationDetails = function () {
  this.url = window.location.href;
  this.itemId = null;
  this.mode = null;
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
  this.returned = null;
  this.sectionArr = [];
  this.sections = {};
  this.finalrating = [];
  this.questionSetCounter = 0;
  this.groupProperties = {};
  this.hodName = "";
  this.hodEmail = "";
  this.ncData = [];
  this.revisionDate = "";
  this.DocumentID = "";
  this.action = "";
};

function whenNewRequestDependeciesLoaded() {
  $spcontext.assignAttributes();
  MainApplication.CurrentPageSubmitFunction =
    MainApplication.NewRequestComponent.confirmSubmit;
  AppRequest = new MainApplication.NewRequestComponent.ApplicationDetails();
  globalDefinitions.extendStages();

  AppRequest.itemId =
    $spcontext.getParameterByName("itemid", window.location.href) ||
    $spcontext.getParameterByName("itemId", window.location.href);
  AppRequest.mode = $spcontext.getParameterByName("mode", window.location.href);

  customWorkflowEngine = new WorkflowManagerEngine(CurrentUserProperties);
  globalDefinitions.SetWorkflowRouting(customWorkflowEngine);
  customWorkflowEngine
    .routeEngine(customWorkflowEngine)
    .setCurrentUserAsInitiator();

  if (AppRequest.itemId !== null && AppRequest.itemId !== "") {
    MainApplication.NewRequestComponent.recoverListData();
  } else {
    globalDefinitions.closeLoader();
  }
}

MainApplication.NewRequestComponent.recoverListData = function () {
  if (!AppRequest.itemId) {
    globalDefinitions.closeLoader();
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

      var canEdit =
        listProperties.ReturnForCorrection === "Yes"

      if (!canEdit) {
        globalDefinitions.HandlerError(
          "This request cannot be edited. Open it from View instead.",
        );
        globalDefinitions.closeLoader();
        $spcontext.redirect(
          "#/viewrequest?itemid=" + encodeURIComponent(AppRequest.itemId),
          false,
        );
        return;
      }

      if (listProperties.DOI) {
        listProperties.DOI = $spcontext.stringnifyDate({
          value: listProperties.DOI,
          includeTime: false,
          format: "yy-mm-dd",
        });
      }

	  listProperties.Transaction_History =
            $spcontext.JSONToObject(
            listProperties.Transaction_History,
          );

      AppRequest.requestDetails = listProperties;
      $spcontext.htmlBind(listProperties);
      MainApplication.NewRequestComponent.populateChecklistFromData(
        listProperties,
      );
      globalDefinitions.closeLoader();
    },
  );
};

MainApplication.NewRequestComponent.populateChecklistFromData = function (
  listProperties,
) {
  var formContainer = document.getElementById("food-inspection-form");
  if (!formContainer) return;

  var elements = formContainer.querySelectorAll("[data-bind]");
  elements.forEach(function (el) {
    var key = el.getAttribute("data-bind");
    if (!key) return;
    var value = listProperties[key];
    if (value === undefined || value === null) return;

    if (el.type === "checkbox") {
      el.checked =
        String(value).toLowerCase() === "yes" ||
        String(value).toLowerCase() === "true";
    } else {
      el.value = value;
    }
  });

  if (listProperties.OverallComments) {
    var comments = document.getElementById("fh-comments");
    if (comments) comments.value = listProperties.OverallComments;
  }
};

MainApplication.NewRequestComponent.confirmSubmit = function (action) {
  AppRequest.action = action || "submit";
  MainApplication.confirmAction =
    MainApplication.NewRequestComponent.actionConfirmed;
  $("#confirmModal").modal("show");
};

MainApplication.NewRequestComponent.actionConfirmed = function () {
  MainApplication.NewRequestComponent.saveDataToList();
};

MainApplication.NewRequestComponent.saveDataToList = function () {
  globalDefinitions.onActionClicked();
  var formData = {};
  var metaForm = $spcontext.bind({});

  if ($spcontext.checkPassedValidation()) {
    formData = MainApplication.NewRequestComponent.getFoodInspectionData();
    formData.RequestCreated = $spcontext.serverDate();
    formData.InitiatorName = CurrentUserProperties.title;
    formData.InitiatorEmailAddress = CurrentUserProperties.login;

    try {
      formData.HOD = SP.FieldUserValue.fromUser(
        MainApplication.staffDetails[formData.InitiatorEmailAddress].HodEmail,
      );
    } catch (e) {
      console.warn("HOD field not set", e);
    }

    const inspectionDateVal = $("#cm-date").val();
    if (inspectionDateVal) {
      const inspectionDate = new Date(inspectionDateVal);
      formData.WeekNumber =
        MainApplication.NewRequestComponent.getWeekNumber(inspectionDate);
      formData.WeekNumber = Number(formData.WeekNumber);
      formData.Year = inspectionDate.getFullYear();
      formData.Month = inspectionDate.getMonth();
    }

    formData = { ...formData, ...metaForm };

    globalDefinitions.callLoader();

    AppRequest.returned =
      (AppRequest.requestDetails &&
        AppRequest.requestDetails.ReturnForCorrection) ||
      "No";

    if (AppRequest.returned === "Yes") {
      formData.ReturnForCorrection = "No";
      formData = customWorkflowEngine
        .routeEngine(customWorkflowEngine)
        .requestHistoryHandler(
          formData,
          AppRequest.requestDetails.Transaction_History,
          { stage: "Author",
			comment: "",
			action: "Report Modified"
			},
        );
      formData = customWorkflowEngine
        .routeEngine(customWorkflowEngine)
        .runRouting(formData);
    } else {
      formData = customWorkflowEngine
        .routeEngine(customWorkflowEngine)
        .requestHistoryHandler(formData, AppRequest.transactionHistory || [], {
          stage: "Author",
		  comment: "",
          action: "Report Created",
        });
      formData = customWorkflowEngine
        .routeEngine(customWorkflowEngine)
        .runRouting(formData);
    }

    console.log("Form Data to be submitted:", formData);
    MainApplication.NewRequestComponent.proceedToList(formData);
  } else {
    globalDefinitions.HandlerError("", true);
    globalDefinitions.onActionFailed();
  }
};

MainApplication.NewRequestComponent.proceedToList = function (formData) {
  if (!AppRequest.itemId) {
    fhicContext.createItems(
      [formData],
      globalDefinitions.stageDefinitions.listname,
      function (createdItemsProperties) {
        var itemID = createdItemsProperties[0].get_id();
        var updateObj = {};
        updateObj.ID = itemID;
        updateObj.WorkflowRequestID =
          globalDefinitions.stageDefinitions.workflowcode + itemID;

        AppRequest.requestDetails = formData;
        AppRequest.requestDetails.WorkflowRequestID =
          updateObj.WorkflowRequestID;
        updateObj.Title = updateObj.WorkflowRequestID;
        updateObj.LastTimeItemModifiedByWorklow = $spcontext.serverDate();
        updateObj.SLA_COUNT_UPDATED = "No";

        fhicContext.updateItems(
          [updateObj],
          globalDefinitions.stageDefinitions.listname,
          function () {
            globalDefinitions.HandlerSuccess(
              "Food inspection submitted successfully",
            );
            MainApplication.NewRequestComponent.resetFoodInspectionForm();
            globalDefinitions.closeLoader();
            globalDefinitions.AuditLogManager_SaveLog({
              Action:
                "Submitted Food Inspection " +
                AppRequest.requestDetails.WorkflowRequestID,
            });
            globalDefinitions.onActionCompleted();
            $spcontext.redirect("#/", false);
          },
        );
      },
    );
  } else {
    formData.ID = AppRequest.requestDetails.ID;
    fhicContext.updateItems(
      [formData],
      globalDefinitions.stageDefinitions.listname,
      function () {
        var msg =
          AppRequest.returned === "Yes"
            ? "Request updated and resubmitted successfully"
            : "Request updated successfully";
        globalDefinitions.HandlerSuccess(msg);
        globalDefinitions.closeLoader();
        globalDefinitions.AuditLogManager_SaveLog({
          Action:
            (AppRequest.returned === "Yes" ? "Resubmitted" : "Updated") +
            " Food Inspection " +
            AppRequest.requestDetails.WorkflowRequestID,
        });
        globalDefinitions.onActionCompleted();
        $spcontext.redirect("#/", false);
      },
    );
  }
};

MainApplication.NewRequestComponent.getFoodInspectionData = function () {
  var form = {};
  const elements = document.querySelectorAll(
    "#food-inspection-form [data-bind]",
  );

  elements.forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (!key) return;

    if (el.type === "checkbox") {
      form[key] = el.checked ? "Yes" : "No";
    } else {
      form[key] = el.value ? el.value.trim() : "";
    }
  });

  return form;
};

MainApplication.NewRequestComponent.resetFoodInspectionForm = function () {
  const formContainer = document.getElementById("food-inspection-form");
  if (!formContainer) {
    console.warn("Form container not found");
    return;
  }

  const checkboxes = formContainer.querySelectorAll(
    'input[type="checkbox"]',
  );
  checkboxes.forEach((checkbox) => {
    checkbox.checked = false;
  });

  const commentsField = document.getElementById("fh-comments");
  if (commentsField) {
    commentsField.value = "";
  }

  return true;
};

MainApplication.NewRequestComponent.getWeekNumber = function (date) {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
};
