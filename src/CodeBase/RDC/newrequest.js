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
};

function whenNewRequestDependeciesLoaded() {
	$spcontext.assignAttributes();
	MainApplication.CurrentPageSubmitFunction = MainApplication.NewRequestComponent.confirmSubmit;
	AppRequest = new MainApplication.NewRequestComponent.ApplicationDetails();
	globalDefinitions.extendStages();

	AppRequest.itemId = $spcontext.getParameterByName("itemid", window.location.href);
	AppRequest.mode = $spcontext.getParameterByName("mode", window.location.href);

	customWorkflowEngine = new WorkflowManagerEngine(CurrentUserProperties);
	globalDefinitions.SetWorkflowRouting(customWorkflowEngine);
	customWorkflowEngine.routeEngine(customWorkflowEngine).setCurrentUserAsInitiator();
	globalDefinitions.closeLoader();
}

// Form submission processes
MainApplication.NewRequestComponent.confirmSubmit = function (action) {
	MainApplication.confirmAction = MainApplication.NewRequestComponent.actionConfirmed;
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
    	formData.HOD = SP.FieldUserValue.fromUser(MainApplication.staffDetails[formData.InitiatorEmailAddress].HodEmail);
		// formData.Title = formData.ManagementRepEmail;

		// var dateCreatedCode = $spcontext.stringnifyDate({
		// 	includeTime: true,
		// 	timeSpace: false,
		// 	format: "dd-mm-yy",
		// });
		// formData.WorkflowRequestID = formData.NCReferenceID;
		const inspectionDate = new Date($("#cm-date").val());

		formData.WeekNumber = MainApplication.NewRequestComponent.getWeekNumber(inspectionDate);
		formData.WeekNumber = Number(formData.WeekNumber);
		formData.Year = inspectionDate.getFullYear();
		formData.Month = inspectionDate.getMonth();
		formData = { ...formData, ...metaForm };

		console.log("Form Data to be submitted:", formData);
		MainApplication.NewRequestComponent.proceedToList(formData);
	} else {
		globalDefinitions.HandlerError("", true);
        globalDefinitions.onActionFailed();
	}

};

MainApplication.NewRequestComponent.proceedToList = function (formData) {

	fhicContext.createItems([formData], globalDefinitions.stageDefinitions.listname, function (createdItemsProperties) {
		var itemID = createdItemsProperties[0].get_id();
		var updateObj = {};
		updateObj.ID = itemID;
		updateObj.WorkflowRequestID = globalDefinitions.stageDefinitions.workflowcode + itemID;

		AppRequest.requestDetails = formData;
		AppRequest.requestDetails.WorkflowRequestID = updateObj.WorkflowRequestID;
		updateObj.Title = updateObj.WorkflowRequestID;

		updateObj.LastTimeItemModifiedByWorklow = $spcontext.serverDate();
		updateObj.SLA_COUNT_UPDATED = "No";

		fhicContext.updateItems([updateObj], globalDefinitions.stageDefinitions.listname, function () {
			globalDefinitions.HandlerSuccess(`Survey submitted successfully`);
			MainApplication.NewRequestComponent.resetFoodInspectionForm();
			$spcontext.redirect("#/", false);
			globalDefinitions.closeLoader();

			globalDefinitions.AuditLogManager_SaveLog({
				Action: `Submitted Food Survey  ${AppRequest.requestDetails.WorkflowRequestID}`,
			});
			// });

			globalDefinitions.onActionCompleted();
		});
	});
};

MainApplication.NewRequestComponent.getFoodInspectionData = function () {
    var form = {};   // Main object as requested
    // Get ALL fields that have data-bind attribute
    const elements = document.querySelectorAll('#food-inspection-form [data-bind]');

    elements.forEach(el => {
        const key = el.getAttribute('data-bind');
        if (!key) return;

        if (el.type === 'checkbox') {
            form[key] = el.checked ? "Yes" : "No";
        } else {
            // For textarea and other inputs
            form[key] = el.value ? el.value.trim() : "";
        }
    });

    console.log("Form Data:", form);
    return form;
}

MainApplication.NewRequestComponent.resetFoodInspectionForm = function () {
    const formContainer = document.getElementById('food-inspection-form');
    
    if (!formContainer) {
        console.warn("Form container not found");
        return;
    }

    // Reset all checkboxes (toggles)
    const checkboxes = formContainer.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset comments textarea
    const commentsField = document.getElementById('fh-comments');
    if (commentsField) {
        commentsField.value = "";
    }

	globalDefinitions.HandlerSuccess("Form has been cleared successfully.");
    return true;
}


MainApplication.NewRequestComponent.getWeekNumber = function (date) {
    // Clone the date so we don't modify the original
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

    // Set to nearest Thursday
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));

    // Get first day of the year
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));

    // Calculate full weeks
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}