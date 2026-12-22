import * as React from "react";
import ClientButton from "../../../../Global/ClientButton";

require("approverequest");

declare global {
  interface Window {
    loadApproveRequestComponent: () => void;
  }
}

export default class ApproveRequest extends React.Component<{}, {}> {
  public render(): React.ReactElement {
    return (
      <div className="form-card">
        <h1 className="form-card-title">Approve Food Inspection</h1>

        <div className="form-card">
          <div id="create-menu-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Date of Inspection</label>
                <input
                  className="form-input"
                  type="text"
                  speed-bind="DOI"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
              <div className="form-group">
                <label className="form-label">Time</label>
                <input
                  className="form-input"
                  type="text"
                  speed-bind="TOI"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  className="form-input"
                  type="text"
                  speed-bind="Location"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
              <div className="form-group">
                <label className="form-label">Initiator</label>
                <input
                  className="form-input"
                  type="text"
                  speed-bind="InitiatorName"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
            </div>
          </div>

          <div className="table-wrap" style={{ marginTop: "20px" }}>
            <table aria-label="Inspection checklist" id="approve-checklist" />
          </div>

          
        </div>

        <div className="form-group" style={{ marginTop: "20px" }}>
          <label className="form-label">Comments / Recommendations</label>
          <textarea
            className="form-input"
            rows={3}
            speed-bind="OverallComments"
            speed-bind-class="MetaData"
            readOnly
          />
        </div>

        <div id="commentBox" style={{ marginTop: "20px" }}>
          <div className="form-group">
            <label className="form-label" htmlFor="fh-comments">
              Comments (Line Manager)
            </label>
            <textarea
              className="form-input"
              rows={4}
              id="approvercomment"
              speed-bind-validate="ApproverComment"
              speed-include-control="false"
              speed-as-static="true"
              speed-validate-type="ApproverComment"
              speed-event-switch="false"
              speed-validate-msg="Please tell us why you want to decline this report!"
              placeholder="Enter text here..."
              defaultValue={""}
            />
          </div>
        </div>


          <div className="form-actions" style={{ marginTop: "20px" }}>
            <ClientButton
              func="ApproveRequestComponent.confirmAction"
              clax="btn btn-primary"
              prop="Approved"
            >
              <i className="fa-solid fa-check" aria-hidden="true" /> Approve
            </ClientButton>
            <ClientButton
              func="ApproveRequestComponent.confirmAction"
              clax="btn btn-ghost"
              prop="Declined"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" /> Decline
            </ClientButton>
          </div>

          <div className="row mt-3" style={{ marginTop: "20px" }}>
          <h3>Audit Trail</h3>
          <table className="w-full table-mobile">
            <thead className="border-b border-gray-200">
              <tr>
                <th
                  className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider"
                  scope="col"
                >
                  Name
                </th>
                <th
                  className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider"
                  scope="col"
                >
                  Stage
                </th>
                <th
                  className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider"
                  scope="col"
                >
                  Action
                </th>
                <th
                  className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider"
                  scope="col"
                >
                  Comment
                </th>
                <th
                  className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider"
                  scope="col"
                >
                  Action Time
                </th>
              </tr>
            </thead>
            <tbody id="logs"></tbody>
          </table>
        </div>

      </div>
    );
  }

  public componentDidMount(): void {
    window.loadApproveRequestComponent();
  }
}
