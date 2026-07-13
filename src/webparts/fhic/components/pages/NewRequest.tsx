import * as React from "react";
import ClientButton from "../../../../Global/ClientButton";

require("newrequest");

// Checklist items with speed-bind keys
const CHECKLIST_SECTIONS: {
  section: string;
  items: Array<{ text: string; bind: string }>;
}[] = [
  {
    section: "Personal Hygiene",
    items: [
      { text: "Are staff medically fit for work?", bind: "StaffMedicallyFit" },
      {
        text: "Are staff wearing clean, suitable and protective clothing & following personal hygiene rules?",
        bind: "StaffWearingProtectiveClothing",
      },
      {
        text: "Are washing hand basins clean?",
        bind: "WashingHandBasinsClean",
      },
      {
        text: "Are staff toilets & changing facilities clean & tidy?",
        bind: "StaffToiletsClean",
      },
    ],
  },
  {
    section: "Food Hygiene",
    items: [
      {
        text: "Is kitchen utensil kept in a clean condition?",
        bind: "KitchenUtensilsClean",
      },
      {
        text: "Are all food & hand contact surfaces e.g. work surfaces, slicers, fridge handles, food probe in good conditions & cleaned/disinfected?",
        bind: "FoodContactSurfacesClean",
      },
    ],
  },
  {
    section: "Food Storage",
    items: [
      {
        text: "Are ready-to-eat food stored separately from raw food in fridges & freezers?",
        bind: "ReadyToEatFoodSeparated",
      },
      { text: "Are foods in fridges/freezers covered?", bind: "FoodCovered" },
      { text: "Are food stores clean & tidy?", bind: "FoodStoreClean" },
      {
        text: "Are dried food stuff stored properly e.g. off the floor, in covered containers?",
        bind: "DryFoodProperlyStored",
      },
    ],
  },
  {
    section: "Food Preparation",
    items: [
      {
        text: "Are cutting boards separate for raw meat and other items?",
        bind: "SeparateCuttingBoards",
      },
      {
        text: "Do you ensure that the centre of beef and poultry are no longer pink to kill dangerous bacteria w cooking?",
        bind: "BeefPoultryFullyCooked",
      },
    ],
  },
  {
    section: "Pest Control",
    items: [
      {
        text: "Are premises pest proof & free from any signs of pests?",
        bind: "PremisesPestFree",
      },
      {
        text: "Where necessary are external doors/windows fitted with suitable nets?",
        bind: "DoorsWindowsHaveNets",
      },
      {
        text: "Is food properly protected from risk of contamination by pests?",
        bind: "FoodProtectedFromPests",
      },
    ],
  },
  {
    section: "Waste Control",
    items: [
      {
        text: "Is waste in food rooms stored correctly?",
        bind: "WasteStoredCorrectly",
      },
      {
        text: "Is food waste stored correctly outside?",
        bind: "FoodWasteStoredOutsideCorrectly",
      },
      { text: "Is the refuse area kept clean?", bind: "RefuseAreaClean" },
      {
        text: "Is unfit food clearly labeled & stored separately from other foods?",
        bind: "UnfitFoodLabeled",
      },
    ],
  },
];

export default class NewRequest extends React.Component<{}, {}> {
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
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  className="form-input"
                  type="date"
                  id="cm-date"
                  speed-bind-validate="DOI"
                  speed-bind-class="MetaData"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="cm-day">
                  Time
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="cm-day"
                  speed-bind-validate="TOI"
                  placeholder="Enter time of Inspection"
                  speed-bind-class="MetaData"
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="cm-seats">
                Location
                <span className="req" aria-hidden="true">
                    *
                  </span>
              </label>
              <input
                className="form-input"
                type="text"
                id="cm-seats"
                speed-bind-validate="Location"
                speed-bind-class="MetaData"
              />
            </div>
          </div>
        </div>

        <div id="food-inspection-form">
          {CHECKLIST_SECTIONS.map((group, sectionIndex) => (
            <fieldset
              className="form-group"
              key={group.section}
              style={{ marginBottom: "18px" }}
            >
              <legend
                style={{
                  marginBottom: "10px",
                  fontWeight: 700,
                  fontSize: "16px",
                }}
              >
                {group.section}
              </legend>

              {group.items.map((item, itemIndex) => {
                const id = `fh-${sectionIndex}-${itemIndex}`;
                return (
                  <div
                    className="form-row"
                    key={id}
                    style={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      padding: "10px 0",
                      borderBottom: "1px solid var(--rule)",
                    }}
                  >
                    <label
                      className="form-label"
                      htmlFor={id}
                      style={{ margin: 0, flex: 1 }}
                    >
                      {item.text}
                    </label>
                    <label className="toggle" aria-label={item.text}>
                      <input type="checkbox" id={id} data-bind={item.bind} />
                      <span className="toggle-track" />
                      <span className="toggle-thumb" />
                    </label>
                  </div>
                );
              })}
            </fieldset>
          ))}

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
            />
          </div>

          <div className="form-actions">
            <ClientButton
              func="NewRequestComponent.confirmSubmit"
              clax="btn btn-primary"
              attr=""
            >
              <i className="fa-solid fa-check" aria-hidden="true" /> Submit
              inspection
            </ClientButton>
            <ClientButton
              func="NewRequestComponent.resetFoodInspectionForm"
              clax="btn btn-ghost"
            >
              Clear
            </ClientButton>
          </div>
        </div>
      </div>
    );
  }

  public componentDidMount(): void {
    window.loadNewRequestComponent();
  }
}
