import * as React from "react";

require("dashboard");

declare global {
  interface Window {
    loadDashboardComponent: () => void;
  }
}

export default class Dashboard extends React.Component<{}, {}> {
  public render(): React.ReactElement {
    return (
      <section
        className="view active"
        id="dashboard-page"
        aria-labelledby="dashboard-title"
      >
        <div className="section-header" style={{ marginBottom: 14 }}>
          <h2 className="section-title" id="dashboard-title">
            Dashboard
          </h2>
        </div>

        <div id="dashboard-stats" className="dashboard-stats-grid" />

        <div id="dashboard-tabs" style={{ marginBottom: 12 }} />

        <p className="record-info norequest hidden text-center py-6 text-gray-500 text-sm sm:text-base">
          No requests found for this view.
        </p>

        <div className="table-wrap" id="tasktable">
          <table aria-label="Food inspection requests">
            <thead className="threport">
              <tr>
                <th>S/N</th>
                <th speed-table-data="InitiatorName" scope="col">
                  Initiator
                </th>
                <th speed-table-data="DOI" scope="col">
                  Date
                </th>
                <th speed-table-data="Location" scope="col">
                  Location
                </th>
                <th speed-table-data="Current_Approver" scope="col">
                  Current Approver
                </th>
                <th speed-table-data="Approval_Status" scope="col">
                  Status
                </th>
                <th speed-table-data="Title" scope="col">
                  Action
                </th>
              </tr>
            </thead>
            <tbody id="speed-data-table" />
          </table>
        </div>
        <div
          style={{ marginTop: "10px" }}
          id="myrequestpagination"
          className="pagination"
        />
      </section>
    );
  }

  public componentDidMount(): void {
    window.loadDashboardComponent();
  }
}
