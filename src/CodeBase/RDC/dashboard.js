loadDashboardComponent = function () {
  if (MainApplication.cachedState.mode) {
    whenDashboardDependeciesLoaded();
  } else {
    MainApplication.cachedState.pageStateCall = loadDashboardComponent;
  }
};

var AppRequest;
var customWorkflowEngine;

MainApplication.DashboardComponent = MainApplication.DashboardComponent || {};

MainApplication.DashboardComponent.ApplicationDetails = function () {
  this.url = window.location.href;
  this.itemId = null;
  this.mode = null;
  this.requestDetails = {};
  this.transactionHistory = [];
  this.defaultStage = "AA0";
  this.pendingItems = [];
  this.myItems = [];
};

whenDashboardDependeciesLoaded = function () {
  globalDefinitions.callLoader();
  globalDefinitions.extendStages();
  globalDefinitions.sortResponse();
  AppRequest = new MainApplication.DashboardComponent.ApplicationDetails();
  AppRequest.pendingItems = [];
  AppRequest.myItems = [];

  customWorkflowEngine = new WorkflowManagerEngine(CurrentUserProperties);

  fhicContext.DataForTable.tablecontentId = "speed-data-table";
  fhicContext.DataForTable.pagesize = 20;
  fhicContext.DataForTable.paginateSize = 5;
  fhicContext.DataForTable.modifyTR = false;
  fhicContext.DataForTable.context = fhicContext;
  fhicContext.DataForTable.paginationbId = "myrequestpagination";
  fhicContext.DataForTable.paginationuId = "toppagination";

  fhicContext.DataForTable.propertiesHandler = {
    DOI: function (valueToEva) {
      return $spcontext.stringnifyDate({
        value: valueToEva.DOI,
        includeTime: false,
        format: "dd/mm/yy",
      });
    },
    Title: function (valueToEva) {
      var viewStr = `
                <a href="#/viewrequest?itemId=${valueToEva.WorkflowRequestID}" class="btn btn-sm btn-primary btn-icon">
                    <i class="fa-solid fa-eye" style="font-size:11px"></i>
                </a>`;

      var appStr = `
                <a href="#/approverequest?itemId=${valueToEva.WorkflowRequestID}" class="btn btn-sm btn-primary btn-icon">
                    <i class="fa-solid fa-pen" style="font-size:11px"></i>
                </a>`;

      var editStr = `
                <a href="#/newrequest?itemId=${valueToEva.WorkflowRequestID}" class="btn btn-sm btn-primary btn-icon">
                    <i class="fa-solid fa-pen" style="font-size:11px"></i>
                </a>`;

      if (
        valueToEva.Approval_Status === "Pending" &&
        valueToEva.ReturnForCorrection === "No"
      ) {
        return `<div>${appStr}</div>`;
      } else if (
        valueToEva.Approval_Status === "Pending" &&
        valueToEva.ReturnForCorrection === "Yes"
      ) {
        return editStr;
      } else {
        return viewStr;
      }
    },
  };

  $("#dashboard-tabs").empty();
  $("#dashboard-tabs").append(`
    <div class="dashboard-tabs">
        <button id="pendingTab" class="tab-btn active" data-tab="pending">
            Action Required (<span id="auditsAwaitingMyAction"></span>)
        </button>
        <button id="myAuditsTab" class="tab-btn" data-tab="myAudits">
            My Submissions
        </button>
    </div>
  `);

  $("#pendingTab")
    .off("click")
    .on("click", function () {
      $(".tab-btn").removeClass("active");
      $(this).addClass("active");
      MainApplication.DashboardComponent.currentTab = "Pending";
      MainApplication.DashboardComponent.showTableData(AppRequest.pendingItems);
    });

  $("#myAuditsTab")
    .off("click")
    .on("click", function () {
      $(".tab-btn").removeClass("active");
      $(this).addClass("active");
      MainApplication.DashboardComponent.currentTab = "MyAudits";
      MainApplication.DashboardComponent.showTableData(AppRequest.myItems);
    });

  MainApplication.DashboardComponent.currentTab = "Pending";
  MainApplication.DashboardComponent.retrievePending();
  MainApplication.DashboardComponent.retrieveMyItems();
  setTimeout(function () {
    globalDefinitions.closeLoader();
  }, 2000);
};

MainApplication.DashboardComponent.retrievePending = function () {
  var query = [
    {
      ascending: "FALSE",
      orderby: "Modified",
    },
    {
      operator: "Eq",
      field: "Approval_Status",
      type: "Text",
      val: "Pending",
    },
  ];

  if (
    MainApplication.configuredTaskMembers[
      globalDefinitions.stageDefinitions.lineManager
    ].belongs
  ) {
    query.push({
      evaluator: "Or",
      operator: "Eq",
      field: "Current_Approver",
      type: "Text",
      val: globalDefinitions.stageDefinitions.lineManager,
    });
  }

  if (globalDefinitions.stageDefinitions.employee) {

    query.push({

        evaluator: "Or",

        operator: 'Eq',

        field: 'PendingUserLogin',

        type: 'Text',

        val: CurrentUserProperties.email

    });

  }


  if (globalDefinitions.stageDefinitions.hod) {
    query.push({
      evaluator: "Or",
      operator: "Eq",
      field: "PendingUserLogin",
      type: "Text",
      val: CurrentUserProperties.email,
    });
  }

  var extraProperties = [
    "ID",
    "Title",
    "WorkflowRequestID",
    "Current_Approver",
    "Current_Approver_Code",
    "Approval_Status",
    "DOI",
    "TOI",
    "Location",
    "InitiatorName",
    "InitiatorEmailAddress",
    "Transaction_History",
    "ReturnForCorrection",
    "ProcessStatus",
    "PendingUserEmail",
    "PendingUserLogin",
    "WeekNumber",
    "Year",
    "Month",
  ];

  fhicContext.getItem(
    globalDefinitions.stageDefinitions.listname,
    fhicContext.camlBuilder(query),
    function (_spMeta) {
      var listEnumerator = _spMeta.getEnumerator();
      AppRequest.pendingItems = [];
      while (listEnumerator.moveNext()) {
        var item = listEnumerator.get_current();
        var row = {};
        extraProperties.forEach(function (col) {
          try {
            row[col] = item.get_item(col);
          } catch (e) {
            row[col] = null;
          }
        });
        row.ID = item.get_id();
        AppRequest.pendingItems.push(row);
      }

      $("#auditsAwaitingMyAction").text(AppRequest.pendingItems.length);

      if (MainApplication.DashboardComponent.currentTab === "Pending") {
        MainApplication.DashboardComponent.showTableData(
          AppRequest.pendingItems,
        );
      }
      MainApplication.DashboardComponent.renderStats();
    },
  );
};

MainApplication.DashboardComponent.retrieveMyItems = function () {
  var query = [
    {
      ascending: "FALSE",
      orderby: "Modified",
      viewScope: "RecursiveAll",
    },
    {
      operator: "Eq",
      field: "InitiatorEmailAddress",
      type: "Text",
      val: CurrentUserProperties.email,
    },
  ];

  var extraProperties = [
    "ID",
    "Title",
    "WorkflowRequestID",
    "Current_Approver",
    "Current_Approver_Code",
    "Approval_Status",
    "DOI",
    "TOI",
    "Location",
    "InitiatorName",
    "InitiatorEmailAddress",
    "Transaction_History",
    "ReturnForCorrection",
    "ProcessStatus",
    "PendingUserEmail",
    "PendingUserLogin",
    "WeekNumber",
    "Year",
    "Month",
  ];

  fhicContext.getItem(
    globalDefinitions.stageDefinitions.listname,
    fhicContext.camlBuilder(query),
    function (_spMeta) {
      var listEnumerator = _spMeta.getEnumerator();
      AppRequest.myItems = [];
      while (listEnumerator.moveNext()) {
        var item = listEnumerator.get_current();
        var row = {};
        extraProperties.forEach(function (col) {
          try {
            row[col] = item.get_item(col);
          } catch (e) {
            row[col] = null;
          }
        });
        row.ID = item.get_id();
        AppRequest.myItems.push(row);
      }

      // $("#myAuditsCount").text(AppRequest.myItems.length);

      if (MainApplication.DashboardComponent.currentTab === "MyAudits") {
        MainApplication.DashboardComponent.showTableData(AppRequest.myItems);
      }
      MainApplication.DashboardComponent.renderStats();
    },
  );
};

MainApplication.DashboardComponent.renderStats = function () {
  var pendingItems = (AppRequest.pendingItems || []).filter(function (item) {
    return item.Approval_Status === "Pending";
  });
  var myItems = AppRequest.myItems || [];
  var completedItems = myItems.filter(function (item) {
    return item.Approval_Status === "Completed";
  });

  $("#dashboard-stats").html(`
          <div class="stat-card accent">
            <div class="stat-label">Action Required</div>
            <div class="stat-value">${pendingItems.length}</div>
          </div>
          <div class="stat-card accent">
            <div class="stat-label">My Submissions</div>
            <div class="stat-value">${myItems.length}</div>
          </div>
          <div class="stat-card accent">
            <div class="stat-label">Completed</div>
            <div class="stat-value">${completedItems.length}</div>
          </div>
        `);
};

MainApplication.DashboardComponent.showTableData = function (tableData) {
  if (!tableData || tableData.length === 0) {
    $("#tasktable").hide();
    $("#speed-data-table").empty();
    $(".threport").hide();
    $(".norequest").show();
  } else {
    $("#tasktable").show();
    $(".threport").show();
    $(".norequest").hide();
    fhicContext.manualTable(tableData);
  }

  $("#dashboard-page").addClass("active");
  globalDefinitions.closeLoader();
};
