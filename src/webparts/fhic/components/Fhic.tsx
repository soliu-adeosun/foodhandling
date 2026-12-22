import * as React from 'react';
import type { IFhicProps } from './IFhicProps';

import {Route, Routes, HashRouter} from "react-router-dom";
import {Layout} from "../../../Global/Layout";
import NewRequest from "./pages/NewRequest";
import Report from './pages/Report';
import ViewRequest from './pages/ViewRequest';
import Dashboard from './pages/Dashboard';
import ApproveRequest from './pages/ApproveRequest';

require('main');

declare global {
    interface Window {
        globalProp: any;
        loadNewRequestComponent: () => void;
        loadReportComponent : () => void;
        loadViewRequestComponent : () => void;
        loadDashboardComponent: () => void;
        loadApproveRequestComponent: () => void;
    }
}

export default class Fhic extends React.Component<IFhicProps> {
  public render(): React.ReactElement<IFhicProps> {
    const {} = this.props;

    return (
      <>
          <HashRouter>
              <Routes>
                  <Route path="/" element={<Layout />}>
                      <Route index element={<Dashboard />} />
                      <Route path="newrequest" element={<NewRequest />} />
                      <Route path="report" element={<Report />} />
                      <Route path="viewrequest" element={<ViewRequest />} />
                      <Route path="approverequest" element={<ApproveRequest />} />
                  </Route>
              </Routes>
          </HashRouter>
      </>
    );
  }
}
