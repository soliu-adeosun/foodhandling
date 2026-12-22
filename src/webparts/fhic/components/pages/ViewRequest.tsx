import * as React from "react";
import { Link } from "react-router-dom";

require("viewrequest");

export default class ViewRequest extends React.Component<{}, {}> {
  public render(): React.ReactElement {
    return (
      <div className="form-card">
        <h1 className="form-card-title">Food Handling Inspection Checklist</h1>

        <div className="form-card">
          <div id="create-menu-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="cm-date">
                  Date of Inspection
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="cm-date"
                  speed-bind="DOI"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="cm-day">
                  Time
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="cm-day"
                  speed-bind="TOI"
                  placeholder="Enter time of Inspection"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="cm-seats">
                Location
              </label>
              <input
                className="form-input"
                type="text"
                id="cm-seats"
                speed-bind="Location"
                speed-bind-class="MetaData"
                readOnly
              />
            </div>
            <div className="form-row">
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
              <div className="form-group">
                <label className="form-label">Approval Status</label>
                <input
                  className="form-input"
                  type="text"
                  speed-bind="Approval_Status"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Current Approver</label>
                <input
                  className="form-input"
                  type="text"
                  speed-bind="Current_Approver"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
              <div className="form-group">
                <label className="form-label">Request ID</label>
                <input
                  className="form-input"
                  type="text"
                  speed-bind="WorkflowRequestID"
                  speed-bind-class="MetaData"
                  readOnly
                />
              </div>
            </div>
          </div>
        </div>

        <div id="food-inspection-form">
          <fieldset className="form-group" style={{ marginBottom: 18 }}>
            <legend style={{ marginBottom: 10, fontWeight: 700, fontSize: 16 }}>
              Personal Hygiene
            </legend>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-0-0"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are staff medically fit for work?
              </label>
              <label
                className="toggle"
                aria-label="Are staff medically fit for work?"
              >
                <input
                  type="checkbox"
                  id="fh-0-0"
                  data-bind="StaffMedicallyFit"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-0-1"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are staff wearing clean, suitable and protective clothing &amp;
                following personal hygiene rules?
              </label>
              <label
                className="toggle"
                aria-label="Are staff wearing clean, suitable and protective clothing & following personal hygiene rules?"
              >
                <input
                  type="checkbox"
                  id="fh-0-1"
                  data-bind="StaffWearingProtectiveClothing"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-0-2"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are washing hand basins clean?
              </label>
              <label
                className="toggle"
                aria-label="Are washing hand basins clean?"
              >
                <input
                  type="checkbox"
                  id="fh-0-2"
                  data-bind="WashingHandBasinsClean"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-0-3"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are staff toilets &amp; changing facilities clean &amp; tidy?
              </label>
              <label
                className="toggle"
                aria-label="Are staff toilets & changing facilities clean & tidy?"
              >
                <input
                  type="checkbox"
                  id="fh-0-3"
                  data-bind="StaffToiletsClean"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </fieldset>
          <fieldset className="form-group" style={{ marginBottom: 18 }}>
            <legend style={{ marginBottom: 10, fontWeight: 700, fontSize: 16 }}>
              Food Hygiene
            </legend>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-1-0"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Is kitchen utensil kept in a clean condition?
              </label>
              <label
                className="toggle"
                aria-label="Is kitchen utensil kept in a clean condition?"
              >
                <input
                  type="checkbox"
                  id="fh-1-0"
                  data-bind="KitchenUtensilsClean"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-1-1"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are all food &amp; hand contact surfaces e.g. work surfaces,
                slicers, fridge handles, food probe in good conditions &amp;
                cleaned/disinfected?
              </label>
              <label
                className="toggle"
                aria-label="Are all food & hand contact surfaces e.g. work surfaces, slicers, fridge handles, food probe in good conditions & cleaned/disinfected?"
              >
                <input
                  type="checkbox"
                  id="fh-1-1"
                  data-bind="FoodContactSurfacesClean"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </fieldset>
          <fieldset className="form-group" style={{ marginBottom: 18 }}>
            <legend style={{ marginBottom: 10, fontWeight: 700, fontSize: 16 }}>
              Food Storage
            </legend>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-2-0"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are ready-to-eat food stored separately from raw food in fridges
                &amp; freezers?
              </label>
              <label
                className="toggle"
                aria-label="Are ready-to-eat food stored separately from raw food in fridges & freezers?"
              >
                <input
                  type="checkbox"
                  id="fh-2-0"
                  data-bind="ReadyToEatFoodSeparated"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-2-1"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are foods in fridges/freezers covered?
              </label>
              <label
                className="toggle"
                aria-label="Are foods in fridges/freezers covered?"
              >
                <input type="checkbox" id="fh-2-1" data-bind="FoodCovered" />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-2-2"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are food stores clean &amp; tidy?
              </label>
              <label
                className="toggle"
                aria-label="Are food stores clean & tidy?"
              >
                <input type="checkbox" id="fh-2-2" data-bind="FoodStoreClean" />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-2-3"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are dried food stuff stored properly e.g. off the floor, in
                covered containers?
              </label>
              <label
                className="toggle"
                aria-label="Are dried food stuff stored properly e.g. off the floor, in covered containers?"
              >
                <input
                  type="checkbox"
                  id="fh-2-3"
                  data-bind="DryFoodProperlyStored"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </fieldset>
          <fieldset className="form-group" style={{ marginBottom: 18 }}>
            <legend style={{ marginBottom: 10, fontWeight: 700, fontSize: 16 }}>
              Food Preparation
            </legend>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-3-0"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are cutting boards separate for raw meat and other items?
              </label>
              <label
                className="toggle"
                aria-label="Are cutting boards separate for raw meat and other items?"
              >
                <input
                  type="checkbox"
                  id="fh-3-0"
                  data-bind="SeparateCuttingBoards"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-3-1"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Do you ensure that the centre of beef and poultry are no longer
                pink to kill dangerous bacteria w cooking?
              </label>
              <label
                className="toggle"
                aria-label="Do you ensure that the centre of beef and poultry are no longer pink to kill dangerous bacteria w cooking?"
              >
                <input
                  type="checkbox"
                  id="fh-3-1"
                  data-bind="BeefPoultryFullyCooked"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </fieldset>
          <fieldset className="form-group" style={{ marginBottom: 18 }}>
            <legend style={{ marginBottom: 10, fontWeight: 700, fontSize: 16 }}>
              Pest Control
            </legend>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-4-0"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Are premises pest proof &amp; free from any signs of pests?
              </label>
              <label
                className="toggle"
                aria-label="Are premises pest proof & free from any signs of pests?"
              >
                <input
                  type="checkbox"
                  id="fh-4-0"
                  data-bind="PremisesPestFree"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-4-1"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Where necessary are external doors/windows fitted with suitable
                nets?
              </label>
              <label
                className="toggle"
                aria-label="Where necessary are external doors/windows fitted with suitable nets?"
              >
                <input
                  type="checkbox"
                  id="fh-4-1"
                  data-bind="DoorsWindowsHaveNets"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-4-2"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Is food properly protected from risk of contamination by pests?
              </label>
              <label
                className="toggle"
                aria-label="Is food properly protected from risk of contamination by pests?"
              >
                <input
                  type="checkbox"
                  id="fh-4-2"
                  data-bind="FoodProtectedFromPests"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </fieldset>
          <fieldset className="form-group" style={{ marginBottom: 18 }}>
            <legend style={{ marginBottom: 10, fontWeight: 700, fontSize: 16 }}>
              Waste Control
            </legend>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-5-0"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Is waste in food rooms stored correctly?
              </label>
              <label
                className="toggle"
                aria-label="Is waste in food rooms stored correctly?"
              >
                <input
                  type="checkbox"
                  id="fh-5-0"
                  data-bind="WasteStoredCorrectly"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-5-1"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Is food waste stored correctly outside?
              </label>
              <label
                className="toggle"
                aria-label="Is food waste stored correctly outside?"
              >
                <input
                  type="checkbox"
                  id="fh-5-1"
                  data-bind="FoodWasteStoredOutsideCorrectly"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-5-2"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Is the refuse area kept clean?
              </label>
              <label
                className="toggle"
                aria-label="Is the refuse area kept clean?"
              >
                <input
                  type="checkbox"
                  id="fh-5-2"
                  data-bind="RefuseAreaClean"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div
              className="form-row"
              style={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "10px 0px",
                borderBottom: "1px solid var(--rule)",
              }}
            >
              <label
                className="form-label"
                htmlFor="fh-5-3"
                style={{ margin: 0, flex: "1 1 0%" }}
              >
                Is unfit food clearly labeled &amp; stored separately from other
                foods?
              </label>
              <label
                className="toggle"
                aria-label="Is unfit food clearly labeled & stored separately from other foods?"
              >
                <input
                  type="checkbox"
                  id="fh-5-3"
                  data-bind="UnfitFoodLabeled"
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </fieldset>
          
        </div>

        <div id="food-inspection-form" style={{ marginTop: "20px" }}>
          <div className="form-group">
              <label className="form-label" htmlFor="fh-comments">
                Comments / Recommendations
              </label>
              <textarea
                className="form-input"
                id="fh-comments"
                rows={4}
                placeholder="Add any comments or recommendations from the inspection..."
                speed-bind="OverallComments"
                defaultValue={""}
                readOnly
              />
            </div>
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
              speed-bind="ApproverComment"
              defaultValue={""}
            />
          </div>
        </div>

          <div className="form-actions" style={{ marginTop: "20px" }}>
            <Link to="/" className="btn btn-ghost">
              Back
            </Link>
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
    window.loadViewRequestComponent();
  }
}
